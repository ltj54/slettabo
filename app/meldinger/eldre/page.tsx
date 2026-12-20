import type { Metadata } from "next";
import Link from "next/link";
import boardNotices from "../../styremeldinger.json";
import SiteFooter from "../../site-footer";
import SiteHeader from "../../site-header";

export const metadata: Metadata = {
  title: "Eldre innlegg – Slettabo",
  description: "Eldre meldinger fra styret i Slettaelva borettslag.",
};

export default function OlderNoticesPage() {
  const olderNotices = boardNotices.slice(5);

  return (
    <>
      <SiteHeader />
      <main className="shell older-posts-page" id="innhold" tabIndex={-1}>
        <p><Link href="/meldinger/">« Nyere innlegg</Link></p>
        <h1>Eldre innlegg</h1>
        <p className="notice-intro">Eldre meldinger fra den gamle nettsiden. Datoer og frister kan være utløpt.</p>
        <div className="notice-list">
          {olderNotices.map((notice) => (
            <article className="notice-card" key={notice.id}>
              <h2><Link href={`/meldinger/${notice.id}/`}>{notice.title}</Link></h2>
              <time dateTime={notice.date}>{notice.dateLabel}</time>
              <p>{notice.excerpt}</p>
            </article>
          ))}
        </div>
        <p><Link href="/meldinger/">« Nyere innlegg</Link></p>
      </main>
      <SiteFooter back="home" />
    </>
  );
}
