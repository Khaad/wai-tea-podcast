# WAI TEA Podcast

Site vitrine en français, autonome et statique, prêt pour GitHub Pages. Aucun framework, CDN, tracker, compte utilisateur ou serveur applicatif.

## Prévisualiser localement

Décompresser l'archive, ouvrir un terminal dans le dossier contenant `index.html`, puis :

```sh
python3 -m http.server 8000
```

Ouvrir http://localhost:8000. Le site peut également être ouvert directement via index.html.

## Publier sur GitHub Pages (après validation de l'équipe)

Le déploiement est automatisé par GitHub Actions (`.github/workflows/deploy-pages.yml`) à chaque push sur `main`.

1. Dans le dépôt GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**, puis Save.
2. Committer et pousser `main` (ou lancer le workflow **Deploy GitHub Pages** à la main dans l’onglet Actions).
3. Ouvrir l’URL fournie par le job de déploiement. Pour ce dépôt : https://khaad.github.io/wai-tea-podcast/

Un dépôt public et les fichiers qui s'y trouvent sont visibles par tous. Demander l'accord de Women in AI Morocco avant de rendre public le document ou le site.

## Mettre à jour le contenu

- index.html : page principale, thèmes, partenariats, contact.
- styles.css : mise en page, couleurs et typographie.
- script.js : menu mobile et visionneuse.
- note.html : version texte accessible de la note (adaptée du PDF).
- assets/note-conceptuelle.pdf : document original fourni, non modifié.
- assets/pages/page-*.webp : rendus des quatre pages, consultables même sans lecteur PDF.
- assets/wai-morocco.webp : logo extrait du PDF original.
- assets/wai-w.png : W du logo Women in AI Morocco, utilisé dans l’en-tête.
- assets/hero.webp : photographie illustrative générée pour ce site, ne représente pas un studio existant.
- assets/fonts/ : polices libres DM Sans et Playfair Display, licences OFL incluses.

Pour mettre à jour le document, remplacer le PDF, générer de nouveaux visuels page par page, et adapter note.html et les contrôles si le nombre de pages change.

Le lien de contact utilise l'adresse figurant dans le document : morocco@womeninai.co. Il ouvre le logiciel de messagerie de l'internaute. Les épisodes et canaux de diffusion ne sont pas présentés comme déjà publiés. Aucun lien de chaîne ni de compte social n'a été supposé.
