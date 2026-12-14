import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader, { sectionIds } from "../../site-header";

export const metadata: Metadata = {
  title: "Reglement – Slettabo",
  description: "Husordensreglementet for Slettaelva borettslag med dokumentdato og kilder.",
};

const rulesPdf = "https://ds.garanti.no/proxy/vitec/MSGAR/1c44e7ba-4ae8-4310-8edf-d8780985b552/document/28149215988440/5";
const previousSite = "https://slettabo.vefa.is/index.php/reglement/";

export default function RulesPage() {
  return (
    <>
      <SiteHeader archiveCurrent="location" />
      <main className="shell" id={sectionIds.content} tabIndex={-1}>
        <div className="archive-heading">
          <h1>Reglement</h1>
          <p>Husordensreglement for Slettaelva borettslag, vedtatt 3. mai 2005 og endret 17. april 2013. PDF-en fulgte en salgsoppgave fra desember 2026.</p>
          <a className="intro-link" href={rulesPdf}>Last ned husordensreglementet (PDF)</a>
        </div>
        <section className="resident-info" aria-labelledby="versjon">
          <h2 id="versjon">Versjon og senere vedtak</h2>
          <p>Det finnes senere vedtak om endringer på boligen. Styret må bekrefte hvilken samlet versjon som gjelder i dag.</p>
          <a className="archive-entry-link" href={previousSite}>Les reglementet på den gamle nettsiden (HTML)</a>
        </section>
      </main>
      <footer className="shell footer">
        <Link href="/arkiv/">Tilbake til arkivet</Link>
        <a href={`#${sectionIds.top}`}>Til toppen</a>
      </footer>
    </>
  );
}
