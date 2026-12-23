import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import boardNotices from "../../styremeldinger.json";
import SiteFooter from "../../site-footer";
import SiteHeader from "../../site-header";

type Notice = (typeof boardNotices)[number];

type NoticePageProps = {
  readonly params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return boardNotices.map((notice) => ({ id: notice.id }));
}

export async function generateMetadata({ params }: NoticePageProps): Promise<Metadata> {
  const { id } = await params;
  const notice = boardNotices.find((item) => item.id === id);

  return { title: notice ? `${notice.title} – Slettabo` : "Melding – Slettabo" };
}

export default async function NoticePage({ params }: NoticePageProps) {
  const { id } = await params;
  const notice: Notice | undefined = boardNotices.find((item) => item.id === id);
  if (!notice) notFound();
  const fromOldSite = notice.source !== "board";

  return (
    <>
      <SiteHeader />
      <main className="shell notice-page" id="innhold" tabIndex={-1}>
        <p><Link href="/meldinger/">← Tilbake til meldinger fra styret</Link></p>
        <article className="notice-article">
          {fromOldSite && <p className="notice-intro">Tidligere melding fra den gamle nettsiden. Datoer og frister kan være utløpt.</p>}
          <h1>{notice.title}</h1>
          <time dateTime={notice.date}>{notice.dateLabel}</time>
          {(notice.details.length > 0 ? notice.details : [notice.excerpt]).map((paragraph, index) => (
            <p key={`${index}-${paragraph}`}>{paragraph}</p>
          ))}
          {notice.fullmakt && (
            <div className="notice-proxy">
              <h2>Fullmakt</h2>
              <p>{notice.fullmakt}</p>
              {fromOldSite && <p className="notice-anonymized">Navn og adresse i det opprinnelige eksempelet er anonymisert.</p>}
            </div>
          )}
        </article>
        <p className="notice-back-link"><Link href="/meldinger/">Tilbake til meldinger fra styret</Link></p>
      </main>
      <SiteFooter back="home" />
    </>
  );
}
