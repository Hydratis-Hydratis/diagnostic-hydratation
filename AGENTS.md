
## Internationalisation (FR/EN)
- Public diagnostic UI text goes through `t("<French text>")` from `@/lib/i18n`; English lives in `src/locales/en.ts` keyed by the French source. Why: French stays the source of truth and missing keys fall back to French.
- Stored answer values (options, statut) stay French; translate only at display. Why: calculations, stats and the admin dashboard depend on them.
- Language detection lives in `src/lib/language.ts` (URL > manual choice > /en-gb referrer > browser), tested in `src/test/language.test.ts`. Admin dashboard stays French-only.
- Shop links go through `shopUrl()` so English visitors land on hydratis.co/en-gb/.
