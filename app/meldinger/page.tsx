import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "../site-footer";
import SiteHeader, { sectionIds } from "../site-header";
import boardNotices from "../styremeldinger.json";

export const metadata: Metadata = {
  title: "Meldinger fra styret – Slettabo",
  description: "Innkallinger og andre meldinger fra styret i Slettaelva borettslag.",
};

export default function NoticesPage() {
  return (
    <>
      <SiteHeader currentPath="/meldinger/" />
      <main className="shell older-posts-page" id={sectionIds.content} tabIndex={-1}>
        <h1>Meldinger fra styret</h1>
        <p className="notice-intro">Meldingene er hentet fra den gamle nettsiden. Datoer og frister kan være utløpt.</p>
        <div className="notice-list">
          {boardNotices.slice(0, 5).map((notice) => (
            <article className="notice-card" key={notice.id}>
              <h2><Link href={`/meldinger/${notice.id}/`}>{notice.title}</Link></h2>
              <time dateTime={notice.date}>{notice.dateLabel}</time>
              <p>{notice.excerpt}</p>
            </article>
          ))}
        </div>
        <Link className="older-posts-link" href="/meldinger/eldre/">« Eldre innlegg</Link>
      </main>
      <SiteFooter back="home" />
    </>
  );
}
