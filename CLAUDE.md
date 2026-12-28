# Portfolio d'Aymar Ouedraogo

Site public destiné aux recruteurs (data science, IA, finance quantitative, supply chain, conseil). Next.js, TypeScript, Tailwind CSS. Français à la racine, anglais sous `/en`. Chaque push sur `main` déploie le site.

## Contenu
- Tous les textes sont dans `lib/content.ts`, dans les deux langues. Toute modification se fait en français et en anglais.
- Ne rien inventer. Un chiffre ou un rôle n'entre sur le site que s'il est confirmé par Aymar ou par un document.
- Style : court et concret, sans « je », sans slogan vague. Une carte de projet tient en un titre qui dit le sujet, deux phrases, des faits mesurés et des étiquettes.
- Le brief sous le nom résume les expériences avec les mots d'Aymar (« un an d'expérience en conseil data et IA chez TNP… »). Ne pas le remplacer par un slogan ni par une liste.
- Expériences en style CV : une ligne par réalisation, avec son but ou sa mesure. Pas d'étiquettes de formulaire (« Besoin », « Résultat »).
- Chaque phrase dit à quoi sert le travail. Pas de formule qui reste vague hors contexte (« outil de modélisation », « solution data »).
- Dire « modélisation » des livraisons pour Aiguebelle, pas « prévision ».
- Toujours citer les trois expériences : TNP, Aiguebelle, Kertys.

## Confidentialité
- Aucun nom de banque cliente, code, capture ou document lié à ProcessMate, et aucun lien vers son dépôt.
- Aucune donnée d'Aiguebelle ni de SIANA. Les démonstrations utilisent des données fictives, signalées comme telles.
- Pas de téléphone ni de date de naissance, y compris dans les CV de `public/cv/`.

## Interface
- Le site sert à mettre Aymar en avant auprès des recruteurs. Ordre de l'accueil : accroche, disponibilité et CV, puis les trois expériences, puis les démonstrations et quatre projets au plus par profil.
- Un nouveau projet n'entre dans les quatre que s'il en remplace un plus faible pour le poste visé. Sinon, une ligne dans « Autres projets », ou rien. Pas de nouvelle démonstration sans demande.
- Fond blanc, teintes très légères, un seul bleu pour les liens et les boutons. Pas de grands aplats de couleur saturée.
- Vérifier à 390 px et à 1280 × 640 : l'accroche, le CV et le début des expériences doivent être visibles sans défiler sur ordinateur.

## Avant de pousser
`npm run typecheck && npm run build`
