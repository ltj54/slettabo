import { readFile, writeFile } from "node:fs/promises";

const archive = JSON.parse(await readFile(new URL("../app/arkivlenker.json", import.meta.url), "utf8"));
async function readVisibleText(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  return [...source.matchAll(/>([^<>]+)</g)].map((match) => match[1].trim()).filter(Boolean).join(" ");
}

const homeText = await readVisibleText("../app/page.tsx");
const archiveText = await readVisibleText("../app/arkiv/page.tsx");
const rulesText = await readVisibleText("../app/arkiv/reglement/page.tsx");
const pages = [
  {
    title: "Forside – Informasjon for beboere",
    href: "/slettabo/",
    category: "Nettsiden",
    text: `Praktisk informasjon, beskjeder fra styret og nyhetsbrev for beboere i Slettaelva borettslag. Forhåndsvisning. ${homeText}`,
  },
  {
    title: "Praktisk for beboere",
    href: "/slettabo/#praktisk",
    category: "Nettsiden",
    text: "Brøyting og parkering. Borettslaget organiserer brøyting. Bruk oppmerkede parkeringsplasser, hold kjøreveier og snødeponier fri. Slettaelva grendehus, lokaler for møter og arrangementer, leievilkår. Avfall og sortering, Remiks, tømmekalender. Buss, Svipper, rutetabeller og reiseplanlegger i Tromsø.",
  },
  {
    title: "Meldinger fra styret",
    href: "/slettabo/#meldinger",
    category: "Nettsiden",
    text: "Innkallinger til generalforsamlinger og andre beskjeder fra styret.",
  },
  {
    title: "Kontakt styret",
    href: "/slettabo/#styret",
    category: "Nettsiden",
    text: "Postadresse Slettaelva borettslag, Postboks 6156 Stakkevollan, 9291 Tromsø. Felles e-postadresse kommer når videresendingen er testet.",
  },
  {
    title: "Om Slettaelva borettslag",
    href: "/slettabo/#om-borettslaget",
    category: "Nettsiden",
    text: "Stiftet 16. juli 1987. 75 boliger i Kantarellvegen og Tirilbakken på Kvaløysletta. Tromsø, Sandnessundet, Tromsøya, Bonord, Boligbyggelaget Nord, organisasjonsnummer 944 528 393.",
  },
  {
    title: "Bilder fra borettslaget",
    href: "/slettabo/#bilder",
    category: "Nettsiden",
    text: "Bilder av boligene og fellesområdene. Nordlys, vinter, rekkehus, boliger og besøkende.",
  },
  {
    title: "Arkiv",
    href: "/slettabo/arkiv/",
    category: "Nettsiden",
    text: `Arkivoversikten er en arbeidskladd. Lenker og oppføringer skal kontrolleres, rettes og ryddes. Beboerinfoer, reglement, vedtekter, årsmeldinger, annen informasjon, sider, innlegg og bilder fra den gamle nettsiden. ${archiveText}`,
  },
  {
    title: "Reglement for Slettaelva borettslag",
    href: "/slettabo/arkiv/reglement/",
    category: "Nettsiden",
    text: `Husorden, andelseierens ansvar, nattero, støy, rus, søppel, avfall, snørydding, husdyrhold, dyrehold, hund, båndtvang, parkering, carport, egenkontroll, HMS, bygningsmessige endringer, søknad, generalforsamling, to tredjedels flertall, vinduer, takvinduer, tilbygg, arker, utebod, platting, kommunal godkjenning, befaring, luftebalkong, veranda, våtrom, trampoline. Vedtatt 2005, endret 2013, senere vedtak 2014 og 2015. Arbeidsutkast som styret må bekrefte. ${rulesText}`,
  },
  {
    title: "Beboerinfo nr. 104 – september 2026",
    href: "/slettabo/dokumenter/BEBOERINFO-nr-104-september-2026.pdf",
    category: "Beboerinfoer",
    text: "Siste Beboerinfo. Nyhetsbrev fra september 2026. PDF, åpne eller last ned.",
  },
];

const categoryLabels = {
  beboerinfo: "Beboerinfoer",
  reglement: "Reglement",
  vedtekter: "Vedtekter",
  arsmeldinger: "Årsmeldinger",
  annet: "Annen informasjon",
  sider: "Sider fra den gamle nettsiden",
  innlegg: "Innlegg fra den gamle nettsiden",
  bilder: "Bilder fra den gamle nettsiden",
  oversikter: "Andre oversiktssider",
};

function visibleArchiveEntries() {
  return archive.entries.filter((entry) => {
    if (entry.category !== "beboerinfo") return true;
    const match = /beboerinfo\s+(?:nr\s*)?0*(\d{1,3})\b/i.exec(entry.title.replaceAll("_", " "));
    const issue = match ? Number(match[1]) : 0;
    return issue >= 1 && issue <= 100;
  }).filter((entry, index, all) => {
    if (entry.category !== "beboerinfo") return true;
    const match = /beboerinfo\s+(?:nr\s*)?0*(\d{1,3})\b/i.exec(entry.title.replaceAll("_", " "));
    const issue = match ? Number(match[1]) : 0;
    return all.findIndex((candidate) => {
      const candidateMatch = /beboerinfo\s+(?:nr\s*)?0*(\d{1,3})\b/i.exec(candidate.title.replaceAll("_", " "));
      return candidate.category === "beboerinfo" && Number(candidateMatch?.[1] ?? 0) === issue;
    }) === index;
  });
}

const documents = [
  ...pages,
  ...visibleArchiveEntries().map((entry) => {
    const category = categoryLabels[entry.category] ?? "Arkiv";
    const statusText = entry.status === "broken" ? `Lenken virker ikke: ${entry.note}` : "";
    return {
      title: entry.title,
      href: entry.url,
      category,
      text: [entry.title, category, statusText, entry.note].filter(Boolean).join(". "),
      status: entry.status,
      note: entry.note,
    };
  }),
];

await writeFile(new URL("../public/search-index.json", import.meta.url), `${JSON.stringify({ documents })}\n`, "utf8");
console.log(`Created search index with ${documents.length} entries`);
