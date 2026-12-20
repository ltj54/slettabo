import type { Metadata } from "next";
import archiveIndex from "../arkivlenker.json";
import { beboerinfoSectionId, latestBeboerinfo } from "../beboerinfo";
import SiteFooter from "../site-footer";
import SiteHeader, { sectionIds } from "../site-header";
import boardNotices from "../styremeldinger.json";

export const metadata: Metadata = {
  title: "Arkiv – Slettabo",
  description: "Beboerinfo, generalforsamlinger, reglement og vedtekter for Slettaelva borettslag.",
};

type ArchiveLink = { readonly title: string; readonly url: string };
type ArchiveEntry = ArchiveLink & { readonly category: string; readonly year?: number };

const entries: readonly ArchiveEntry[] = archiveIndex.entries;
const meetingArchiveSectionId = "arsmeldinger";
const generalMeetingTitle = /generalforsamling|valgkomite|årsberetning|årsmelding|sakspapirer|^valg 20/i;
const yearInTitle = /\b(20\d{2})\b/;
const latestIssue: ArchiveLink = {
  title: latestBeboerinfo.title,
  url: `/slettabo/dokumenter/${latestBeboerinfo.filename.replaceAll(" ", "-")}`,
};

function groupByYear(items: readonly (ArchiveLink & { readonly year: number })[]) {
  const groups = new Map<number, ArchiveLink[]>();
  for (const item of items) {
    const group = groups.get(item.year) ?? [];
    group.push(item);
    groups.set(item.year, group);
  }
  return [...groups].sort(([first], [second]) => second - first);
}

const newsletters = groupByYear([
  { ...latestIssue, year: 2026 },
  ...entries.flatMap((entry) => entry.category === beboerinfoSectionId && entry.year
    ? [{ ...entry, year: entry.year }]
    : []),
]);

const meetingArchive = groupByYear([
  ...entries.flatMap((entry) => entry.category === meetingArchiveSectionId && entry.year
    ? [{ ...entry, year: entry.year }]
    : []),
  ...boardNotices.filter((notice) => generalMeetingTitle.test(notice.title)).map((notice) => ({
    title: notice.title,
    url: `/slettabo/meldinger/${notice.id}/`,
    year: Number(yearInTitle.exec(notice.title)?.[1] ?? notice.date.slice(0, 4)),
  })),
]);

const otherCategories = [
  { id: "reglement", title: "Reglement" },
  { id: "vedtekter", title: "Vedtekter" },
  { id: "annet", title: "Annen informasjon" },
];

function ArchiveLinks({ links }: { readonly links: readonly ArchiveLink[] }) {
  return (
    <ul className="archive-links">
      {links.map((link) => {
        const pdf = link.url.endsWith(".pdf");
        return (
          <li key={link.url}>
            <a href={link.url} target={pdf ? "_blank" : undefined} rel={pdf ? "noreferrer" : undefined}>
              {link.title}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function YearGroups({ groups }: { readonly groups: ReturnType<typeof groupByYear> }) {
  return (
    <div className="archive-year-groups">
      {groups.map(([year, links], index) => (
        <details className="archive-year" key={year} open={index === 0}>
          <summary>{year} <span>({links.length})</span></summary>
          <ArchiveLinks links={links} />
        </details>
      ))}
    </div>
  );
}

export default function ArchivePage() {
  return (
    <>
      <SiteHeader archiveCurrent="page" />
      <main className="shell" id={sectionIds.content} tabIndex={-1}>
        <div className="archive-heading">
          <h1>Arkiv</h1>
          <p>Finn Beboerinfo, dokumenter fra generalforsamlinger, reglement og vedtekter.</p>
          <nav className="archive-index" aria-label="Arkivkategorier">
            <ul>
              <li><a href={`#${beboerinfoSectionId}`}>Beboerinfo</a></li>
              <li><a href={`#${meetingArchiveSectionId}`}>Generalforsamlinger og årsdokumenter</a></li>
              {otherCategories.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <section className="resident-info" id={beboerinfoSectionId} aria-labelledby="beboerinfo-tittel" tabIndex={-1}>
          <h2 id="beboerinfo-tittel">Beboerinfo</h2>
          <p><a href={latestIssue.url} download>Last ned siste utgave</a></p>
          <p>Utgavene som er tilgjengelige i arkivet. Nummer 101–103 mangler foreløpig.</p>
          <YearGroups groups={newsletters} />
        </section>
        <section className="resident-info" id={meetingArchiveSectionId} aria-labelledby="arsmeldinger-tittel" tabIndex={-1}>
          <h2 id="arsmeldinger-tittel">Generalforsamlinger og årsdokumenter</h2>
          <p>Innkallinger og andre meldinger er samlet etter møtets år. Årsmeldinger, regnskap og protokoller legges til etter hvert.</p>
          <YearGroups groups={meetingArchive} />
        </section>
        {otherCategories.map(({ id, title }) => (
          <section className="resident-info" key={id} id={id} aria-labelledby={`${id}-tittel`} tabIndex={-1}>
            <h2 id={`${id}-tittel`}>{title}</h2>
            <ArchiveLinks links={entries.filter((entry) => entry.category === id)} />
          </section>
        ))}
      </main>
      <SiteFooter back="home" />
    </>
  );
}
