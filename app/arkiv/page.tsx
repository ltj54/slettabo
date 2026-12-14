import type { Metadata } from "next";
import Link from "next/link";
import archiveIndex from "../arkivlenker.json";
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

const beboerinfoIssuePattern = /beboerinfo\s+(?:nr\s*)?0*(\d{1,3})\b/i;

export default function ArchivePage() {
  const index = archiveIndex as ArchiveIndex;
  const categories = [...publicCategories, ...sourceCategories];
  const brokenCount = index.entries.filter((entry) => entry.status === "broken").length;
  const unknownCount = index.entries.filter((entry) => entry.status === "unknown").length;

  return (
    <>
      <SiteHeader archiveCurrent="page" />
      <main className="shell" id={sectionIds.content} tabIndex={-1}>
        <div className="archive-heading">
          <h1>Arkiv</h1>
          <p>Arkiv og lenker fra den gamle nettsiden.</p>
          <p className="archive-draft-note"><strong>Arbeidskladd:</strong> Arkivoversikten er ikke ferdig. Mange lenker og oppføringer skal kontrolleres, rettes og ryddes før innholdet er klart.</p>
          <p>
            {index.entries.length} lenker, {brokenCount} virker ikke og {unknownCount} kunne ikke bekreftes.{" "}
            Sist sjekket <time dateTime={index.checkedOn}>{index.checkedOn.split("-").reverse().join(".")}</time>.
          </p>
          <nav className="archive-index" aria-label="Arkivkategorier">
            <ul>
              {categories.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        {categories.map(({ id, title }) => {
          const links = index.entries.filter((entry) => entry.category === id);
          const issueLinks = new Map<number, ArchiveEntry>();
          if (id === beboerinfoSectionId) {
            for (const entry of links) {
              const match = beboerinfoIssuePattern.exec(entry.title.replaceAll("_", " "));
              const issue = match ? Number(match[1]) : 0;
              if (issue >= 1 && issue <= 100 && !issueLinks.has(issue)) issueLinks.set(issue, entry);
            }
          }
          const visibleLinks = id === beboerinfoSectionId
            ? [...issueLinks.entries()].sort(([issueA], [issueB]) => issueB - issueA).map(([, entry]) => entry)
            : links;
          return (
            <section className="resident-info" key={id} id={id} aria-labelledby={`${id}-tittel`} tabIndex={-1}>
              <h2 id={`${id}-tittel`}>{title}</h2>
              {id === beboerinfoSectionId && (
                <>
                  <p><strong>{latestBeboerinfo.title}</strong></p>
                  <div className="pdf-actions">
                    <a className="latest-news-action" href={`/slettabo/dokumenter/${latestBeboerinfo.filename.replaceAll(" ", "-")}`} target="_blank" rel="noreferrer">Åpne PDF i ny fane</a>
                    <a className="latest-news-action" href={`/slettabo/dokumenter/${latestBeboerinfo.filename.replaceAll(" ", "-")}`} download="BEBOERINFO-nr-104-september-2026.pdf">Last ned PDF</a>
                  </div>
                  <p>Nye utgaver kommer jevnlig, normalt fire til fem ganger i året.</p>
                </>
              )}
              {id === "reglement" && (
                <Link className="archive-entry-link" href="/arkiv/reglement/">Se husordensreglementet</Link>
              )}
              {id === beboerinfoSectionId && <h3 className="archive-subheading">Eldre utgaver fra nr. 100 til nr. 01</h3>}
              {visibleLinks.length > 0 && (
                <ul className="archive-links">
                  {visibleLinks.map((entry, position) => {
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
