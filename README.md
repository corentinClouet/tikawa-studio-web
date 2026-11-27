# tikawa-studio.fr

Site de Tikawa Studio : Astro 7, statique, en français et en anglais, publié sur GitHub Pages.

## Travailler dessus

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # site dans dist/
npm run check      # types
npm run check:release   # refuse la mise en ligne s'il reste « À COMPLÉTER »
```

## Où sont les choses

- `src/data/games.ts` : les jeux (textes FR/EN, fiche, captures). Pour publier un jeu, remplir `storeUrls` : les boutons « Bientôt » deviennent des liens.
- `src/data/site.ts` : identité de l'éditeur et e-mail de contact, à compléter avant la mise en ligne.
- `src/assets/games/<jeu>/` : icône, bannière (`feature.png`) et captures. Astro les convertit en AVIF/WebP.
- `src/styles/tokens.css` : jetons du design system (Latte par défaut, Espresso en mode sombre).
- `brand/` : logos, variantes de moustaches et ancienne maquette. Ce dossier n'est pas publié.

## Mise en ligne

1. Créer le dépôt GitHub et pousser `main`.
2. Settings > Pages > Source : GitHub Actions. Le workflow `deploy.yml` construit et publie à chaque push.
3. Chez le registraire du domaine : enregistrements A vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (et AAAA `2606:50c0:8000::153` à `8003::153`), CNAME `www` vers `<compte>.github.io`.
4. Settings > Pages : domaine `tikawa-studio.fr`, puis « Enforce HTTPS ».

Le site ne pose ni cookie ni traceur et ne charge rien d'un autre domaine (polices auto-hébergées, CSP en balise meta).
