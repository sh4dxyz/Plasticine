# Crayon studio : consignes pour les agents

- Le site publié est `index.html`. Il est **généré** à partir de `src/`, en recollant les morceaux dans l'ordre de `src/ordre.txt`.
  Le plan des fichiers est dans `src/LISEZMOI.md`.
- **Ne jamais modifier `index.html` à la main.** Modifier le fichier concerné dans `src/`, puis lancer `python3 build.py`.
  `build.py` assemble la page et passe `node --check` sur chaque script.
- Avant un commit, `python3 build.py --check` doit répondre « à jour ». Commiter `src/` et `index.html` ensemble.
- Tout le JavaScript tourne dans une seule portée : l'IIFE est ouverte dans `js/01-langues.js` et fermée dans `js/39-journal-diagnostic.js`.
  Un nom déclaré dans un fichier est visible partout. L'ordre d'exécution est celui de `ordre.txt`.
- Pour découper, fusionner ou renommer un fichier : mettre `ordre.txt` à jour, puis vérifier que `build.py` redonne exactement le même `index.html`
  quand le changement ne devait pas modifier le code.
- Une erreur attrapée ne doit pas être avalée en silence : écrire `catch(e){_ce(e)}`, pas `catch(e){}`.
  Ces erreurs apparaissent dans Menu › Debug.
  Exception : le code d'AudioWorklet passé en chaîne (`WLSRC`, `RVSRC`, dans `js/20-synthese-soustractive.js`) n'a pas accès à `_ce`.
- `serveur/worker.js` est la copie de référence du Worker Cloudflare `crayon-api` (API galerie, comptes, bêta). L'utilisateur le colle lui-même dans le tableau de bord Cloudflare.
  Aucun secret dans ce fichier : `ADMIN_TOKEN` (et, facultatifs, `SALT` et `ORIGINS`) sont réglés dans Cloudflare. Sans `SALT`, le sel est tiré au hasard une fois et gardé dans la table D1 `conf`.
- `.tools/integrate.py` écrit la table `ROMB` dans `src/js/25-editeur.js`, puis relance `build.py`.
- L'utilisateur ne code pas : réponses en français, simples et honnêtes. Travailler sur une branche et faire des sauvegardes.
  `main` est le site en ligne.
