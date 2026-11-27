# Site PacPac Launcher

Site statique (HTML, CSS, JS, sans build) prêt pour GitHub Pages.

## Déploiement
1. Copier tout le dossier (y compris `.nojekyll`) à la racine d'un dépôt ou dans `docs/`.
2. GitHub → Settings → Pages → « Deploy from a branch » → choisir la branche et le dossier.

Tous les chemins sont relatifs : le site fonctionne aussi dans un sous-dossier
(`https://<compte>.github.io/<depot>/`).

## Capture du launcher
Déposer la capture principale ici : `assets/img/captures/launcher-accueil.webp` (+ `launcher-manettes.webp`)
(≈1700×1015). Tant qu'elle est absente, un cadre neutre s'affiche.

## Téléchargement
Au chargement, le site lit `releases/latest` de `Subnaria/PacPac-Launcher` et cherche
l'asset `PacPac-Setup-x64.msi`. Résultat mis en cache 10 min dans la session.

Test des états en local uniquement (localhost / 127.0.0.1) :
`?simulate=available`, `?simulate=none`, `?simulate=offline`.
