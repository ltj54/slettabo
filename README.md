# Slettabo

Tidlig skisse til en enkel beboerside: beskjeder fra styret, nyhetsbrev og kontakt. Skissen inneholder ikke ekte dokumenter, kontaktkanaler eller skjemaer.

## Lokal oppstart

Bruk Node.js-versjonen i `.node-version` og npm-versjonen i `package.json`. Kjør `npm ci` og deretter `npm run dev` fra prosjektmappen. I IntelliJ velger du samme Node.js-versjon som prosjekttolk og starter **Start slettabo**. Forhåndsvisningen ligger på [http://127.0.0.1:3152/](http://127.0.0.1:3152/), som sender deg videre til `/slettabo/`.

- `app/` inneholder Next.js, React, TypeScript og CSS. Turbopack brukes både lokalt og til produksjonsbygget.
- `npm run lint`: lokal kodekontroll. `npm run build`: statisk eksport til `out/`.
- `.github/workflows/pages.yml`: bygger og publiserer fra en bevisst push til `main` etter at GitHub Actions er valgt som Pages-kilde.

## Tilgjengelighet

Skissen bruker [WCAG 2.2 nivå AA](https://www.w3.org/TR/WCAG22/) som mål. Kontroller nye funksjoner med tastatur, synlig fokus, tekstforstørrelse og smal visning. Sjekk også at nye bilder har passende tekstalternativ og at dokumenter som skal publiseres, er tilgjengelige.

Repository: [ltj54/slettabo](https://github.com/ltj54/slettabo). Forhåndsvisning: [ltj54.github.io/slettabo/](https://ltj54.github.io/slettabo/). Første publisering krever én kontrollert commit og push. Senere arbeid forblir lokalt frem til Lars uttrykkelig ber om commit og push. Endelig domene krever nytt bygg med riktig base path og en separat beslutning om hosting og DNS.

Interne dokumenter (`KRAVSPESIFIKASJON.md`, `AVTALEUTKAST_NETTSIDE_OG_DRIFT.md`) og mappen `private/` er lokale og ignoreres av Git. Private nyhetsbrev, e-poster, mottakerlister, kontoopplysninger, fakturaer og passord skal ikke ligge i repositoryet eller i den offentlige forhåndsvisningen.
