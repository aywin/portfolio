# Portfolio d'Aymar Ouedraogo

Site bilingue (français à la racine, anglais sous `/en`), pages statiques. Next.js, TypeScript, Tailwind CSS.

```bash
npm install
npm run dev
```

| Contenu | Fichier |
| --- | --- |
| Tous les textes, en français et en anglais | `lib/content.ts` |
| Liens de contact | `lib/site.ts` |
| CV (garder les noms de fichiers) | `public/cv/` |
| Démonstrations de chaque projet | `components/*-lab.tsx`, `dice-game.tsx`, `banking-figure.tsx` |
| Couleurs de chaque projet | `.panel-*` dans `app/globals.css` |
| Données fictives et modèles des livraisons | `scripts/deliveries.py`, résultat dans `lib/deliveries.json` |

Versions par type de candidature : `/ai`, `/finance`, `/supply-chain`, `/conseil`, et les mêmes sous `/en`. L'ordre des projets, l'introduction et le CV changent, les faits restent les mêmes.

Polices : Instrument Sans (SIL Open Font License), TeX Gyre Pagella pour l'image de partage (GUST Font License).
