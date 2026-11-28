#!/usr/bin/env python3
"""Assemble index.html à partir des morceaux de src/ (ordre donné par src/ordre.txt).

Le site publié reste un seul fichier index.html : on ne modifie JAMAIS index.html à la main,
on modifie le bon fichier de src/ puis on lance :

    python3 build.py           assemble index.html et vérifie la syntaxe du JavaScript (si node est installé)
    python3 build.py --check   vérifie seulement que index.html correspond exactement à src/ (rien n'est écrit)

Les morceaux sont recollés octet par octet, sans rien ajouter : tout le code de l'appli tourne
toujours dans un seul <script> (une seule portée), exactement comme avant le découpage.
"""
import os, re, subprocess, sys, tempfile, hashlib

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
OUT = os.path.join(ROOT, 'index.html')


def assemble():
    names = [l.strip() for l in open(os.path.join(SRC, 'ordre.txt'), encoding='utf-8') if l.strip() and not l.startswith('#')]
    parts = []
    for n in names:
        p = os.path.join(SRC, n)
        if not os.path.isfile(p):
            sys.exit('morceau introuvable : src/' + n)
        parts.append(open(p, 'rb').read())
    listed = set(names)
    for d, _, fs in os.walk(SRC):
        for f in fs:
            rel = os.path.relpath(os.path.join(d, f), SRC).replace(os.sep, '/')
            if rel != 'ordre.txt' and not rel.endswith('.md') and rel not in listed:
                print('attention : src/%s n’est pas dans ordre.txt (ignoré)' % rel)
    return b''.join(parts)


def js_check(html):
    """node --check sur chaque <script> en ligne (le code d'AudioWorklet en chaîne est inclus tel quel)."""
    try:
        subprocess.run(['node', '--version'], capture_output=True, check=True)
    except Exception:
        print('node absent : vérification de syntaxe sautée')
        return True
    ok = True
    blocks = re.findall(rb'<script>(.*?)</script>', html, re.S)
    with tempfile.TemporaryDirectory() as t:
        for i, b in enumerate(blocks):
            f = os.path.join(t, 'b%d.js' % i)
            open(f, 'wb').write(b)
            r = subprocess.run(['node', '--check', f], capture_output=True, text=True)
            if r.returncode:
                ok = False
                print('ERREUR de syntaxe dans le script %d :\n%s' % (i, r.stderr[:1500]))
    print('syntaxe JavaScript :', 'OK (%d scripts)' % len(blocks) if ok else 'ERREUR')
    return ok


def main():
    html = assemble()
    cur = open(OUT, 'rb').read() if os.path.exists(OUT) else b''
    h = hashlib.sha256(html).hexdigest()[:12]
    if '--check' in sys.argv:
        if html == cur:
            print('index.html est à jour (%d octets, %s)' % (len(html), h))
            return 0
        print('index.html ne correspond PAS à src/ : lancer python3 build.py (ou une modif a été faite directement dans index.html)')
        return 1
    if not js_check(html):
        print('index.html NON modifié')
        return 1
    if html == cur:
        print('index.html inchangé (%d octets, %s)' % (len(html), h))
    else:
        open(OUT, 'wb').write(html)
        print('index.html assemblé (%d octets, %s)' % (len(html), h))
    return 0


if __name__ == '__main__':
    sys.exit(main())
