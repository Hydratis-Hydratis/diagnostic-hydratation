# Corriger l'arrivée en anglais depuis hydratis.co/en-gb/

## Cause
Quand un visiteur clique depuis `hydratis.co/en-gb/...` vers le diagnostic (autre site), les navigateurs modernes ne transmettent que l'adresse du site d'origine (`https://www.hydratis.co/`), sans le `/en-gb/`. La détection par provenance ne peut donc jamais voir qu'il vient de la version anglaise : il tombe en français. De plus, un ancien choix « FR » mémorisé dans le navigateur passe avant la provenance.

## Solution
1. **Lien du site anglais (indispensable, côté Shopify)** : sur la version `/en-gb/` de hydratis.co, faire pointer le bouton vers `https://diagnostic.hydratis.app/en-gb` (au lieu de l'adresse actuelle). Cette adresse force l'anglais à 100 %, quel que soit le navigateur. Le lien du site français ne change pas.
2. **Option de secours dans le diagnostic** : accepter aussi `?lang=en` (déjà pris en charge) pour les liens où l'on ne peut pas modifier le chemin.
3. **Garder la langue pendant le parcours** : quand l'adresse contient `/en-gb`, mémoriser « EN » pour que l'anglais reste actif même si la page se recharge sans `/en-gb`.
4. **Vérifier la version en ligne** : republier l'app, puis tester `diagnostic.hydratis.app/en-gb` et `diagnostic-hydratation.lovable.app/en-gb` dans une fenêtre privée → accueil en anglais (« Start my diagnostic »).

## Détails techniques
- `src/lib/language.ts` : inchangé pour la priorité (chemin `/en-gb` > choix mémorisé > provenance > navigateur). Ajouter dans `src/lib/i18n.ts` : si le chemin commence par `/en-gb` ou `/en`, écrire `hydratis_lang=en` dans le stockage local.
- Test ajouté dans `src/test/language.test.ts` : `/en-gb` l'emporte sur un choix « fr » mémorisé.
- Les custom domains servent déjà l'app en mode SPA : la route `/en-gb/*` existe dans `App.tsx`.
