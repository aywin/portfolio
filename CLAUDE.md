# Portfolio d'Aymar Ouedraogo

Site public destiné aux recruteurs (data science, IA, finance quantitative, supply chain, conseil). Next.js, TypeScript, Tailwind CSS. Français à la racine, anglais sous `/en`. Chaque push sur `main` déploie le site.

## Contenu
- Tous les textes sont dans `lib/content.ts`, dans les deux langues. Toute modification se fait en français et en anglais.
- Ne rien inventer. Un chiffre ou un rôle n'entre sur le site que s'il est confirmé par Aymar ou par un document.
- Style : court et concret, sans « je », sans slogan vague. Une carte de projet tient en un titre qui dit le sujet, deux phrases, des faits mesurés et des étiquettes.
- Dire « modélisation » des livraisons pour Aiguebelle, pas « prévision ».
- Toujours citer les trois expériences : TNP, Aiguebelle, Kertys.

## Confidentialité
- Aucun nom de banque cliente, code, capture ou document lié à ProcessMate, et aucun lien vers son dépôt.
- Aucune donnée d'Aiguebelle ni de SIANA. Les démonstrations utilisent des données fictives, signalées comme telles.
- Pas de téléphone ni de date de naissance, y compris dans les CV de `public/cv/`.

## Interface
- Les démonstrations interactives passent en premier : elles ouvrent la page d'accueil et chaque page de projet.
- Fond blanc, teintes très légères, un seul bleu pour les liens et les boutons. Pas de grands aplats de couleur saturée.
- Vérifier à 390 px et à 1280 × 640 : l'accroche et le début de la première démonstration doivent être visibles sans défiler sur ordinateur.

## Avant de pousser
`npm run typecheck && npm run build`
