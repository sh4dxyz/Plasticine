/* Crayon studio : API (Cloudflare Worker « crayon-api » + base D1).
   Copie de référence du code collé dans le tableau de bord Cloudflare (Workers › crayon-api › Modifier le code).
   AUCUN secret ici : ADMIN_TOKEN (et, facultatifs, SALT et ORIGINS) se règlent dans Workers › crayon-api › Paramètres › Variables et secrets.

   Révision 2026-11-28 (audit de sécurité) :
   - suppression d'un projet (DELETE) : essais limités (on ne peut plus deviner le mot de passe admin par essais illimités) ;
   - galerie : ?limit négatif refusé (LIMIT -1 en SQLite = TOUTE la table d'un coup) ;
   - connexions : elles expirent après 90 jours sans utilisation (avant : jamais) ;
   - mot de passe admin comparé en temps constant ;
   - origines autorisées (CORS) réglables par la variable ORIGINS ; sans elle, rien ne change ('*') ;
   - en-tête nosniff sur les réponses ;
   - sel des empreintes d'IP : secret SALT s'il existe, sinon un sel aléatoire créé une fois et gardé dans la base (table conf) ;
   - chacun peut retirer SES projets de la galerie : avec la clé de suppression gardée par l'appareil qui a publié,
     ou avec son compte (projet publié en étant connecté). Le serveur ne garde qu'une empreinte de la clé (dkh)
     et l'empreinte du compte (ow = mêmes 8 octets de SHA-256('o|'+pseudo) que calcule l'appli).
     Colonnes ajoutées automatiquement à la table projects au premier besoin (ALTER TABLE, sans effet si déjà là). */
const MAX = 100000;
const SESSION_DAYS = 90;
let migrated = false, salt0 = null;
/* sel secret des empreintes d'IP : variable SALT si elle existe, sinon tiré au hasard une seule fois et gardé dans la base */
async function saltOf(env) {
  if (env.SALT) return env.SALT;
  if (salt0) return salt0;
  try {
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS conf(k TEXT PRIMARY KEY, v TEXT)').run();
    const r0 = [...crypto.getRandomValues(new Uint8Array(24))].map(x => x.toString(16).padStart(2, '0')).join('');
    await env.DB.prepare('INSERT OR IGNORE INTO conf(k,v) VALUES(?,?)').bind('salt', r0).run();
    const r = await env.DB.prepare('SELECT v FROM conf WHERE k=?').bind('salt').first();
    salt0 = r && r.v ? r.v : r0;
  } catch (e) { return 'crayon'; }
  return salt0;
}
async function migrate(env) {
  if (migrated) return;
  for (const c of ['dkh', 'ow']) { try { await env.DB.prepare('ALTER TABLE projects ADD COLUMN ' + c + " TEXT DEFAULT ''").run(); } catch (e) {} }
  migrated = true;
}
async function hash(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join(''); }
async function allow(env, key, max, win) {
  const now = Math.floor(Date.now() / 1000), k = key + ':' + Math.floor(now / win);
  const r = await env.DB.prepare('INSERT INTO rate(k,n,t) VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n').bind(k, now).first();
  if (Math.random() < 0.02) await env.DB.prepare('DELETE FROM rate WHERE t<?').bind(now - 86400).run();
  return r.n <= max;
}
/* comparaison en temps constant (la durée ne révèle pas combien de caractères sont justes) */
function same(a, b) { a = String(a); b = String(b); let d = a.length ^ b.length; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i % (b.length || 1)); return d === 0; }
/* ORIGINS = adresses du site séparées par des virgules, ex. « https://exemple.github.io,https://plasticine-studio.preview.moncompanion.cloud » */
function corsFor(req, env) {
  const h = {'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type,Authorization', 'Access-Control-Max-Age': '86400', 'X-Content-Type-Options': 'nosniff'};
  const list = String(env.ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (!list.length) h['Access-Control-Allow-Origin'] = '*';
  else { const o = req.headers.get('Origin') || ''; if (list.includes(o)) h['Access-Control-Allow-Origin'] = o; h['Vary'] = 'Origin'; }
  return h;
}
export default {
  async fetch(req, env) {
    const cors = corsFor(req, env);
    const out = (o, s = 200) => new Response(JSON.stringify(o), {status: s, headers: {'Content-Type': 'application/json', ...cors}});
    if (req.method === 'OPTIONS') return new Response(null, {headers: cors});
    const url = new URL(req.url), p = url.pathname.replace(/\/+$/, '');
    const ip = await hash((req.headers.get('CF-Connecting-IP') || '0') + (await saltOf(env)));
    const sessionLc = async tok => {
      if (!tok) return null;
      const th = await hash('s|' + String(tok)), se = await env.DB.prepare('SELECT lc,last_at FROM sessions WHERE tok=?').bind(th).first();
      return se && (+se.last_at || 0) >= Date.now() - SESSION_DAYS * 864e5 ? se.lc : null;
    };
    const isAdmin = () => !!env.ADMIN_TOKEN && same(req.headers.get('Authorization') || '', 'Bearer ' + env.ADMIN_TOKEN);
    try {
      if (p === '/api/projects' && req.method === 'POST') {
        if (!(await allow(env, 'pub:' + ip, 8, 3600))) return out({error: 'Trop de publications, réessaie plus tard.'}, 429);
        const raw = await req.text();
        if (raw.length > MAX + 60000) return out({error: 'Projet trop gros.'}, 413);
        let b; try { b = JSON.parse(raw); } catch { return out({error: 'Format invalide.'}, 400); }
        if (!b || typeof b !== 'object') return out({error: 'Format invalide.'}, 400);
        const title = String(b.title || '').trim().slice(0, 60), author = String(b.author || '').trim().slice(0, 24) || 'Anonyme';
        if (!title || typeof b.data !== 'string' || b.data.length > MAX || b.data.length < 20) return out({error: 'Projet invalide.'}, 400);
        const preview = typeof b.preview === 'string' && b.preview.length <= 40000 && b.preview.startsWith('data:image/') ? b.preview : '';
        const id = crypto.randomUUID().replace(/-/g, '').slice(0, 10);
        await migrate(env);
        const dk = String(b.dk || ''), dkh = /^[a-f0-9]{32}$/.test(dk) ? await hash('d|' + dk) : '';
        const lc = await sessionLc(b.tok), ow = lc ? await hash('o|' + lc) : '';
        await env.DB.prepare('INSERT INTO projects(id,title,author,data,preview,created_at,dkh,ow) VALUES(?,?,?,?,?,?,?,?)').bind(id, title, author, b.data, preview, Date.now(), dkh, ow).run();
        return out({id});
      }
      if (p === '/api/projects' && req.method === 'GET') {
        const lim = Math.max(1, Math.min(48, Math.floor(+url.searchParams.get('limit')) || 24)), before = +url.searchParams.get('before') || Date.now() + 1;
        await migrate(env);
        const r = await env.DB.prepare('SELECT id,title,author,preview,created_at,likes,ow FROM projects WHERE hidden=0 AND created_at<? ORDER BY created_at DESC LIMIT ?').bind(before, lim).all();
        return out({items: r.results});
      }
      const m = p.match(/^\/api\/projects\/([a-z0-9]+)(\/like|\/report)?$/);
      if (m) {
        const id = m[1];
        if (!m[2] && req.method === 'GET') {
          const r = await env.DB.prepare('SELECT id,title,author,data,created_at,likes FROM projects WHERE id=? AND hidden=0').bind(id).first();
          return r ? out(r) : out({error: 'Introuvable.'}, 404);
        }
        if (m[2] === '/like' && req.method === 'POST') {
          if (!(await allow(env, 'like:' + ip, 60, 3600))) return out({error: 'Trop de requêtes.'}, 429);
          const r = await env.DB.prepare('INSERT OR IGNORE INTO likes(pid,ip) VALUES(?,?)').bind(id, ip).run();
          if (r.meta.changes) await env.DB.prepare('UPDATE projects SET likes=likes+1 WHERE id=?').bind(id).run();
          return out({ok: true});
        }
        if (m[2] === '/report' && req.method === 'POST') {
          if (!(await allow(env, 'rep:' + ip, 20, 3600))) return out({error: 'Trop de requêtes.'}, 429);
          const r = await env.DB.prepare('INSERT OR IGNORE INTO reports(pid,ip) VALUES(?,?)').bind(id, ip).run();
          if (r.meta.changes) await env.DB.prepare('UPDATE projects SET reports=reports+1, hidden=CASE WHEN reports+1>=5 THEN 1 ELSE hidden END WHERE id=?').bind(id).run();
          return out({ok: true});
        }
        if (!m[2] && req.method === 'DELETE') {
          if (!(await allow(env, 'del:' + ip, 30, 3600))) return out({error: 'Trop d’essais.'}, 429);
          let ok = isAdmin();
          if (!ok) {
            /* l'auteur : clé de suppression de l'appareil qui a publié, ou compte qui a publié */
            await migrate(env);
            let b = null; try { b = await req.json(); } catch (e) {}
            const row = await env.DB.prepare('SELECT dkh,ow FROM projects WHERE id=?').bind(id).first();
            if (!row) return out({error: 'Introuvable.'}, 404);
            const dk = b && typeof b.dk === 'string' ? b.dk : '';
            if (row.dkh && /^[a-f0-9]{32}$/.test(dk) && same(await hash('d|' + dk), row.dkh)) ok = true;
            if (!ok && row.ow && b && b.tok) { const lc = await sessionLc(b.tok); if (lc && same(await hash('o|' + lc), row.ow)) ok = true; }
          }
          if (!ok) return out({error: 'Tu ne peux supprimer que tes propres projets.'}, 403);
          await env.DB.prepare('DELETE FROM projects WHERE id=?').bind(id).run();
          try { await env.DB.prepare('DELETE FROM likes WHERE pid=?').bind(id).run(); await env.DB.prepare('DELETE FROM reports WHERE pid=?').bind(id).run(); } catch (e) {}
          return out({ok: true});
        }
      }
      const J = async () => { try { const o = await req.json(); return o && typeof o === 'object' ? o : null; } catch { return null; } };
      const rnd = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => x.toString(16).padStart(2, '0')).join('');
      const pbk = async (pass, salt, it) => { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']); const b = await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: it}, k, 256); return it + ':' + [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); };
      const PSRE = /^[\p{L}\p{N}_.\-]{3,20}$/u;
      if ((p === '/api/beta' || p === '/api/beta/hb') && req.method === 'POST') {
        const hb = p === '/api/beta/hb';
        if (!(await allow(env, (hb ? 'hb:' : 'beta:') + ip, hb ? 240 : 5, 3600))) return out({error: 'Trop de requêtes.'}, 429);
        const b = await J(); if (!b) return out({error: 'Format invalide.'}, 400);
        const name = String(b.pseudo || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 24);
        const dev = String(b.dev || '').replace(/[^a-f0-9]/g, '').slice(0, 16);
        const dv = String(b.dv || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 40);
        if (name.length < 2 || dev.length < 8) return out({error: 'Pseudo invalide.'}, 400);
        const now = Date.now(), cc = String((req.cf && req.cf.country) || '').slice(0, 2);
        const upd = hb ? 'seen_at=excluded.seen_at,country=excluded.country,device=excluded.device' : 'pseudo=excluded.pseudo,last_at=excluded.last_at,visits=visits+1,country=excluded.country,seen_at=excluded.seen_at,device=excluded.device';
        await env.DB.prepare('INSERT INTO beta(dev,pseudo,first_at,last_at,visits,country,seen_at,device) VALUES(?,?,?,?,1,?,?,?) ON CONFLICT(dev) DO UPDATE SET ' + upd).bind(dev, name, now, now, cc, now, dv).run();
        if (!hb) return out({ok: true});
        const r = await env.DB.prepare('SELECT COUNT(*) AS n FROM beta WHERE seen_at>?').bind(now - 150000).first();
        return out({online: r.n});
      }
      if (p === '/api/beta' && req.method === 'GET') {
        if (!(await allow(env, 'adm:' + ip, 30, 3600))) return out({error: 'Trop d’essais.'}, 429);
        if (!isAdmin()) return out({error: 'Non autorisé.'}, 401);
        const r = await env.DB.prepare('SELECT pseudo,country,device,first_at,last_at,seen_at,visits FROM beta ORDER BY first_at DESC LIMIT 2000').all();
        const o = await env.DB.prepare('SELECT COUNT(*) AS n FROM beta WHERE seen_at>?').bind(Date.now() - 150000).first();
        const CDB = env.CLOUD || env.DB, st = {};
        try { const c = await CDB.prepare('SELECT COUNT(*) AS n, COUNT(DISTINCT owner) AS o FROM cloud').all(); st.cloud = {sep: !!env.CLOUD, bytes: c.meta.size_after, projects: c.results[0].n, owners: c.results[0].o}; } catch (e) {}
        try { const u = await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first(); st.accounts = u.n; } catch (e) {}
        if (env.CLOUD) { try { const d = await env.DB.prepare('SELECT 1').all(); st.db = {bytes: d.meta.size_after}; } catch (e) {} }
        return out({items: r.results, online: o.n, st});
      }
      const am = p.match(/^\/api\/acc\/(check|signup|login|logout)$/);
      if (am && req.method === 'POST') {
        const b = await J(); if (!b) return out({error: 'Format invalide.'}, 400);
        if (am[1] === 'logout') { const t = String(b.tok || ''); if (t) await env.DB.prepare('DELETE FROM sessions WHERE tok=?').bind(await hash('s|' + t)).run(); return out({ok: true}); }
        const pseudo = String(b.pseudo || '').trim(), lc = pseudo.toLowerCase();
        if (!PSRE.test(pseudo)) return out({error: 'Pseudo : 3 à 20 caractères (lettres, chiffres, _ . -).'}, 400);
        if (am[1] === 'check') {
          if (!(await allow(env, 'ck:' + ip, 300, 3600))) return out({error: 'Trop de requêtes.'}, 429);
          const r = await env.DB.prepare('SELECT 1 AS x FROM users WHERE lc=?').bind(lc).first();
          return out({free: !r});
        }
        const pass = String(b.pass || '');
        if (pass.length < 6 || pass.length > 128) return out({error: 'Mot de passe : 6 caractères minimum.'}, 400);
        if (am[1] === 'signup') {
          if (!(await allow(env, 'su:' + ip, 5, 3600))) return out({error: 'Trop de comptes créés, réessaie plus tard.'}, 429);
          const salt = rnd(16), h = await pbk(pass, salt, 10000);
          const r = await env.DB.prepare('INSERT OR IGNORE INTO users(lc,pseudo,salt,hash,created_at) VALUES(?,?,?,?,?)').bind(lc, pseudo, salt, h, Date.now()).run();
          if (!r.meta.changes) return out({error: 'Ce pseudo est déjà pris.'}, 409);
        } else {
          if (!(await allow(env, 'lg:' + ip, 20, 3600)) || !(await allow(env, 'lgu:' + lc, 20, 3600))) return out({error: 'Trop d’essais, réessaie dans une heure.'}, 429);
          const u = await env.DB.prepare('SELECT salt,hash FROM users WHERE lc=?').bind(lc).first();
          if (!u || !same(await pbk(pass, u.salt, +String(u.hash).split(':')[0] || 10000), u.hash)) return out({error: 'Pseudo ou mot de passe incorrect.'}, 401);
        }
        const u2 = await env.DB.prepare('SELECT pseudo FROM users WHERE lc=?').bind(lc).first();
        const tok = rnd(24), now = Date.now();
        await env.DB.prepare('INSERT INTO sessions(tok,lc,created_at,last_at) VALUES(?,?,?,?)').bind(await hash('s|' + tok), lc, now, now).run();
        if (Math.random() < 0.05) await env.DB.prepare('DELETE FROM sessions WHERE last_at<?').bind(now - SESSION_DAYS * 864e5).run();
        return out({token: tok, pseudo: u2.pseudo});
      }
      const cm = p.match(/^\/api\/cloud\/(list|get|put|del)$/);
      if (cm && req.method === 'POST') {
        const CDB = env.CLOUD || env.DB;
        if (!(await allow(env, 'cloud:' + ip, 240, 3600))) return out({error: 'Trop de requêtes.'}, 429);
        const b = await J(); if (!b) return out({error: 'Format invalide.'}, 400);
        const th = await hash('s|' + String(b.tok || '')), now = Date.now();
        const se = await env.DB.prepare('SELECT lc,last_at FROM sessions WHERE tok=?').bind(th).first();
        /* connexion inutilisée depuis plus de 90 jours : expirée */
        if (!se || (+se.last_at || 0) < now - SESSION_DAYS * 864e5) { if (se) await env.DB.prepare('DELETE FROM sessions WHERE tok=?').bind(th).run(); return out({error: 'Connexion expirée, reconnecte-toi.'}, 401); }
        if ((+se.last_at || 0) < now - 864e5) await env.DB.prepare('UPDATE sessions SET last_at=? WHERE tok=?').bind(now, th).run();
        const owner = 'u:' + se.lc, id = String(b.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 24);
        if (cm[1] === 'list') {
          const r = await CDB.prepare('SELECT id,title,t FROM cloud WHERE owner=? ORDER BY t DESC LIMIT 300').bind(owner).all();
          return out({items: r.results});
        }
        if (!id) return out({error: 'Projet invalide.'}, 400);
        if (cm[1] === 'get') {
          const r = await CDB.prepare('SELECT title,t,data AS d FROM cloud WHERE owner=? AND id=?').bind(owner, id).first();
          return r ? out(r) : out({error: 'Introuvable.'}, 404);
        }
        if (cm[1] === 'del') {
          await CDB.prepare('DELETE FROM cloud WHERE owner=? AND id=?').bind(owner, id).run();
          return out({ok: true});
        }
        const d = String(b.d || '');
        if (d.length < 20 || d.length > 300000) return out({error: 'Projet trop gros.'}, 413);
        const ex = await CDB.prepare('SELECT 1 AS x FROM cloud WHERE owner=? AND id=?').bind(owner, id).first();
        if (!ex) { const c = await CDB.prepare('SELECT COUNT(*) AS n FROM cloud WHERE owner=?').bind(owner).first(); if (c.n >= 200) return out({error: 'Limite de 200 projets en ligne atteinte.'}, 403); }
        await CDB.prepare('INSERT INTO cloud(owner,id,title,t,data,th) VALUES(?,?,?,?,?,?) ON CONFLICT(owner,id) DO UPDATE SET title=excluded.title,t=excluded.t,data=excluded.data').bind(owner, id, String(b.title || 'Sans titre').slice(0, 60), +b.t || Date.now(), d, '').run();
        return out({ok: true});
      }
      return out({error: 'Introuvable.'}, 404);
    } catch (e) { return out({error: 'Erreur serveur.'}, 500); }
  }
};
