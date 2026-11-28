# Code source de Crayon studio

Le site publié est un seul fichier, `index.html`. Il est **assemblé** à partir des morceaux de ce dossier,
recollés dans l'ordre de `ordre.txt` octet par octet (rien n'est ajouté entre eux).

- On modifie un fichier de `src/`, jamais `index.html` directement.
- Ensuite on lance `python3 build.py` : il assemble `index.html` et vérifie la syntaxe du JavaScript.
- `python3 build.py --check` vérifie que `index.html` correspond exactement à `src/`, sans rien écrire.

Tout le JavaScript tourne toujours dans **un seul** `<script>` et une seule portée.
`js/01-langues.js` ouvre `(function(){` et `js/39-journal-diagnostic.js` la referme.
Une fonction ou une variable d'un fichier est donc visible dans tous les autres, comme avant le découpage.
L'ordre d'exécution est celui de `ordre.txt`.

## Plan

| Fichier | Contenu |
|---|---|
| `page/1-tete.html` | `<head>`, métadonnées, journal des erreurs attrapées (`_ce`), début du `<style>` |
| `css/styles.css` | toute la feuille de style |
| `page/2-corps.html` | fin du style, three.js et lamejs, HTML du corps de page, ouverture du `<script>` principal |
| `js/01-langues.js` | début de la portée, traductions (I18N), changement de langue |
| `js/02-theme-formes-instruments.js` | thèmes, icônes, canvas, liste des instruments (KINDS, EXTRA, ALL) |
| `js/03-outils-pinceaux.js` | outils (paillettes, glitch, gate, teinte, ciseaux, vague…), rendu des traits, bus de note (nbRun, aFree) |
| `js/04-audio-sons.js` | construction du moteur audio, réverbe des pads, chargement des sons (sons/index.json, mp3), kits |
| `js/05-boules.js` | mode Boules |
| `js/06-sequenceur.js` | lecture des traits en notes, arpèges, préparation des notes |
| `js/07-batterie.js` | batterie (pas, coups, kits) |
| `js/08-sequences-playlist.js` | séquences, rythmes, superpositions, filtre, playlist, automations |
| `js/09-tiroir-studio-pads.js` | tiroir Studio (morceau, grille d'arrangement, pads, visualiseurs, patterns) |
| `js/10-routing-batterie.js` | effets par élément de batterie, sidechain, glisser-déposer d'effets |
| `js/11-lab-gammes.js` | Lab : roues de gammes |
| `js/12-lab-visuels.js` | Lab › Visuels (Néon 3D, Tetris, Vortex, Cercle, Orbe, Gammes 3D…) |
| `js/13-lab-aiguillage.js` | dessin des visuels du Lab (`drawLabVis`), barre des styles et passage Lab / Visuels (`lvUI`, `lvMode`) |
| `js/14-lab-sampleur-video.js` | sampleur YouTube, enregistrement vidéo des visuels, dessin du Lab (drawLab) |
| `js/15-diagnostic-planificateur.js` | mesureur de performances (PERF), envoi du diagnostic (DSEND), relance et garde-fou audio, planificateur (sched) |
| `js/16-instruments-visuels-evenements.js` | instruments visuels, sustain, sons d'animaux, événements |
| `js/17-scene-3d.js` | scène 3D (three.js) |
| `js/18-instruments-detailles.js` | instruments détaillés (v3) |
| `js/19-daw-presets-ambre.js` | tempo, métronome, export, presets d'instruments, aperçu |
| `js/20-synthese-soustractive.js` | moteur soustractif, AudioWorklets (jup-ladder, rol-voice), réglages en direct |
| `js/21-synthese-fm.js` | moteur FM (DX7) |
| `js/22-synthese-autres-moteurs.js` | PPG, Buchla, Karplus, granulaire, Solina, vocodeur, TB-303, MS-20, Juno, Prophet… |
| `js/23-banques-presets-synthes.js` | sons personnalisés, banques et recettes de presets des synthés |
| `js/24-effets-presets-utilisateur.js` | effets par instrument, presets utilisateur |
| `js/25-editeur.js` | éditeur de son (synthèse, échantillons, effets), table ROMB (écrite par `.tools/integrate.py`) |
| `js/26-habillages-vst.js` | façades « VST » des fenêtres de synthé |
| `js/27-bibliotheque-sons.js` | pools de presets par instrument |
| `js/28-sampler.js` | Sampler |
| `js/29-sons-du-monde-nouveaux-synthes.js` | sons du monde, Taurus, Stylophone, FX Box, banques des nouvelles machines |
| `js/30-logos-instruments.js` | logos et icônes animées des instruments |
| `js/31-banque-synthes-donnees.js` | données de la banque de presets des synthés (SYNP) |
| `js/32-presets-apercu-arpege-volumes.js` | ordre des presets, aperçu, ambre, arpège, volumes, playlists réactives |
| `js/33-mini-carte.js` | mini-carte du morceau (tiroir Batterie) |
| `js/34-entrees-modes.js` | gestes, entrées et changement de mode |
| `js/35-accueil.js` | écran d'accueil, changelog, crédits et licences |
| `js/36-projets-beta.js` | projets, partage, galerie, bêta |
| `js/37-app-installable.js` | Réglages, app installable (PWA), sons hors ligne |
| `js/38-boucle.js` | boucle d'animation principale |
| `js/39-journal-diagnostic.js` | journal de diagnostic (Debug), fin de la portée |
| `page/3-fin.html` | fermeture du `<script>` et de la page |
