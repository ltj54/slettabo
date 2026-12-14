import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import PdfPreview from "./pdf-preview";
import { beboerinfoSectionId, latestBeboerinfo } from "../beboerinfo";
import SiteFooter from "../site-footer";
import SiteHeader, { sectionIds } from "../site-header";

export const metadata: Metadata = {
  title: "Arkiv – Slettabo",
  description: "Beboerinfoer, reglement, vedtekter og årsmeldinger for Slettaelva borettslag.",
};

const publicCategories = [
  { id: beboerinfoSectionId, title: "Beboerinfoer" },
  { id: "reglement", title: "Reglement" },
  { id: "vedtekter", title: "Vedtekter" },
  { id: "arsmeldinger", title: "Årsmeldinger" },
  { id: "annet", title: "Annen informasjon" },
];

const sourceCategories = [
  { id: "sider", title: "Sider fra den gamle nettsiden" },
  { id: "innlegg", title: "Innlegg fra den gamle nettsiden" },
  { id: "bilder", title: "Bilder fra den gamle nettsiden" },
  { id: "oversikter", title: "Andre oversiktssider" },
];

type ArchiveEntry = {
  title: string;
  url: string;
  category: string;
  status: "ok" | "broken" | "unknown";
  note: string;
};

type ArchiveIndex = {
  checkedOn: string;
  entries: ArchiveEntry[];
};

async function readLocalArchiveIndex(): Promise<ArchiveIndex | null> {
  // Kildelisten kan inneholde opplysninger som krever gjennomgang før publisering.
  if (process.env.NODE_ENV !== "development") return null;

  try {
    const contents = await readFile(join(process.cwd(), "private", "arkivlenker.json"), "utf8");
    return JSON.parse(contents) as ArchiveIndex;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export default async function ArchivePage() {
  const index = await readLocalArchiveIndex();
  let latestPdf: string | undefined;
  if (process.env.NODE_ENV === "development") {
    try {
      const file = await readFile(join(process.cwd(), "private", latestBeboerinfo.filename));
      latestPdf = file.toString("base64");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
  const categories = index ? [...publicCategories, ...sourceCategories] : publicCategories;
  const brokenCount = index?.entries.filter((entry) => entry.status === "broken").length;
  const unknownCount = index?.entries.filter((entry) => entry.status === "unknown").length;

  return (
    <>
      <SiteHeader archiveCurrent="page" />
      <main className="shell" id={sectionIds.content} tabIndex={-1}>
        <div className="archive-heading">
          <h1>Arkiv</h1>
          {index ? (
            <>
              <p>Intern lenkeoversikt fra den gamle nettsiden.</p>
              <p>
                {index.entries.length} lenker, {brokenCount} virker ikke og {unknownCount} kunne ikke bekreftes.{" "}
                Sist sjekket <time dateTime={index.checkedOn}>{index.checkedOn.split("-").reverse().join(".")}</time>.
              </p>
            </>
          ) : (
            <p>Her finner du reglementet. Flere arkivdokumenter kommer etter gjennomgang.</p>
          )}
          <nav className="archive-index" aria-label="Arkivkategorier">
            <ul>
              {categories.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        {categories.map(({ id, title }) => {
          const links = index?.entries.filter((entry) => entry.category === id) ?? [];
          return (
            <section className="resident-info" key={id} id={id} aria-labelledby={`${id}-tittel`} tabIndex={-1}>
              <h2 id={`${id}-tittel`}>{title}</h2>
              {id === beboerinfoSectionId && (
                <>
                  <p><strong>{latestBeboerinfo.title}</strong></p>
                  {latestPdf ? (
                    <PdfPreview base64={latestPdf} />
                  ) : (
                    <p>Utgaven legges ut etter gjennomgang.</p>
                  )}
                  <p>Nye utgaver kommer jevnlig, normalt fire til fem ganger i året.</p>
                </>
              )}
              {id === "reglement" && (
                <Link className="archive-entry-link" href="/arkiv/reglement/">Se husordensreglementet</Link>
              )}
              {links.length > 0 && (
                <ul className="archive-links">
                  {links.map((entry, position) => {
                    const statusId = entry.status === "ok" ? undefined : `${id}-status-${position}`;
                    return (
                      <li key={entry.url}>
                        <a href={entry.url} aria-describedby={statusId}>{entry.title}</a>
                        {statusId && (
                          <span className="archive-link-status" id={statusId}>
                            {entry.status === "broken" ? "Virker ikke" : "Kunne ikke bekreftes"} ({entry.note})
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </main>
      <SiteFooter back="home" />
    </>
  );
}
