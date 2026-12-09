# Corriger l'affichage anglais sur hydratis.co/en-gb/

## Cause (vérifiée)
La page anglaise `https://www.hydratis.co/en-gb/pages/hydration-assessment-hydratis` intègre le diagnostic dans un cadre (iframe) dont l'adresse est `https://diagnostic.hydratis.app/` — la même que la version française. Dans un cadre venant d'un autre site, les navigateurs ne transmettent que `https://www.hydratis.co/`, sans le `/en-gb/`. Le diagnostic ne peut donc pas savoir qu'il est sur la page anglaise et s'affiche en français.

## Solution
1. **Modifier l'adresse du cadre sur la page anglaise (côté Shopify, à faire par vous)** : remplacer
   `<iframe src="https://diagnostic.hydratis.app/" ...>`
   par
   `<iframe src="https://diagnostic.hydratis.app/en-gb" ...>`
   uniquement sur la page `/en-gb/`. La page française reste inchangée. Cette adresse force l'anglais à 100 %.
2. **Dans le diagnostic** : quand l'adresse contient `/en-gb`, l'anglais l'emporte toujours, même si « FR » a été choisi avant, et reste actif pendant tout le parcours.
3. **Republier l'app**, puis vérifier `https://diagnostic.hydratis.app/en-gb` en fenêtre privée → « Start my diagnostic ».

## Détails techniques
- `src/lib/i18n.ts` : si le chemin commence par `/en-gb` ou `/en`, enregistrer `hydratis_lang=en` dans le stockage local (le chemin a déjà priorité dans `detectLanguage`).
- Test ajouté dans `src/test/language.test.ts` : `/en-gb` l'emporte sur un choix « fr » mémorisé.
- Le menu de la page anglaise pointe aussi vers la page française `/pages/diagnostic-hydratation-hydratis` : à corriger côté Shopify si souhaité.
