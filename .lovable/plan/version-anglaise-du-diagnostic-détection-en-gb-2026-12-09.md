# Version anglaise du diagnostic (détection /en-gb/)

## Objectif
Un visiteur qui arrive depuis le site anglais (`hydratis.co/en-gb/...`) voit le diagnostic directement en anglais, sans changer le lien existant. Les liens produits de la page de résultats renvoient vers la boutique anglaise `hydratis.co/en-gb/...`. Le dashboard admin reste en français.

## Détection de la langue (par ordre de priorité)
```text
1. URL du diagnostic : ?lang=en  ou  /en-gb   -> anglais (lien fiable à mettre plus tard sur le site anglais)
2. Choix manuel FR/EN déjà fait (mémorisé sur l'appareil)
3. Page de provenance contient "/en-gb"       -> anglais (fonctionne avec le lien actuel)
4. Langue du navigateur en anglais            -> anglais
5. Sinon                                      -> français
```
Un petit sélecteur FR / EN reste visible en haut pour changer à tout moment.

## Ce qui sera traduit
- Écran d'accueil, questions et réponses du diagnostic, écrans thématiques, messages et boutons
- Page de résultats : scores, recommandations, textes explicatifs
- Widget d'aide, page introuvable
- E-mails éventuels envoyés au visiteur : langue enregistrée avec le diagnostic pour les envoyer dans la bonne langue

## Boutique
Chaque lien `https://www.hydratis.co/...` devient `https://www.hydratis.co/en-gb/...` en anglais.

## Suivi dans le dashboard
La langue est enregistrée sur chaque diagnostic ; un filtre/une répartition FR/EN est ajouté dans l'onglet Profils ou Acquisition.

## Détails techniques
- Ajouter `i18next`, `react-i18next` ; fichiers `src/locales/fr.json` et `src/locales/en.json` ; init dans `src/lib/i18n.ts` avec la détection ci-dessus (`document.referrer`, `URLSearchParams`, `localStorage`, `navigator.language`).
- Route `/en-gb` dans `App.tsx` pointant vers `Index` qui force `en`.
- Remplacer les textes en dur via `t()` dans `OnboardingScreen`, `DiagnosticChat`, `ThematicScreen`, sélecteurs, `ResultsDisplay`, `HelpChatWidget`, `NotFound`, et les données de questions dans `src/data/`. Les valeurs stockées (clés de réponses) restent identiques pour ne pas casser calculs ni stats.
- Helper `shopUrl(path)` qui préfixe `/en-gb` selon la langue.
- Migration : colonne `language text default 'fr'` sur `diagnostics`, renseignée à la création ; `admin-analytics` agrège par langue.
- Attribut `<html lang>` mis à jour.
- Test unitaire de la fonction de détection (referrer `/en-gb/` → en, `?lang=en` → en, défaut → fr).

## Point à valider
Traductions anglaises rédigées par l'IA, à relire par votre équipe avant mise en ligne.
