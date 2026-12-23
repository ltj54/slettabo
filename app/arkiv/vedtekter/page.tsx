import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "../../site-footer";
import SiteHeader, { sectionIds } from "../../site-header";
import { sitePath } from "../../site-path";

export const metadata: Metadata = {
  title: "Vedtekter – Slettabo",
  description: "Vedtektene for Slettaelva borettslag.",
};

const pdfUrl = sitePath("/dokumenter/vedtekter.pdf");

export default function BylawsPage() {
  return (
    <>
      <SiteHeader archiveCurrent="page" />
      <main className="shell rules-content" id={sectionIds.content} tabIndex={-1}>
        <section className="resident-info">
          <h1>Vedtekter</h1>
          <p>Vedtektene er tilgjengelige som PDF. Dokumentet er hentet fra arkivet på den gamle nettsiden.</p>
          <p className="pdf-actions">
            <a className="latest-news-action" href={pdfUrl} target="_blank" rel="noreferrer">Åpne vedtektene i ny fane</a>
            <a className="archive-entry-link" href={pdfUrl} download="Slettaelva-borettslag-vedtekter.pdf">Last ned PDF</a>
          </p>
          <Link className="archive-entry-link" href="/arkiv/">Tilbake til arkivet</Link>
        </section>
      </main>
      <SiteFooter back="archive" />
    </>
  );
}
