import Link from "next/link";
import PhotoGallery from "./photo-gallery";
import { beboerinfoSectionId, latestBeboerinfo } from "./beboerinfo";
import boardNotices from "./styremeldinger.json";
import SiteFooter from "./site-footer";
import SiteHeader, { sectionIds } from "./site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="shell" id={sectionIds.content} tabIndex={-1}>
        <section className="intro" aria-labelledby="sidetittel">
          <PhotoGallery hero />
          <div className="intro-content">
            <p className="draft">Forhåndsvisning</p>
            <h1 id="sidetittel">Informasjon for beboere</h1>
            <p className="intro-summary">Praktisk informasjon, beskjeder fra styret og nyhetsbrev for beboere i Slettaelva borettslag.</p>
            <div className="intro-actions">
              <a className="intro-link" href={`#${sectionIds.practicalInfo}`}>Se praktisk info</a>
              <Link className="archive-entry-link" href="/arkiv/reglement/">Se borettslagets reglement</Link>
            </div>
          </div>
        </section>
        <section className="latest-news" aria-labelledby="siste-beboerinfo">
          <div>
            <p className="latest-news-label">Siste utgave</p>
            <h2 id="siste-beboerinfo">{latestBeboerinfo.title}</h2>
            <p>Nye utgaver kommer jevnlig, normalt fire til fem ganger i året.</p>
          </div>
          <div className="latest-news-actions">
            <a className="latest-news-action" href={`/slettabo/dokumenter/${latestBeboerinfo.filename.replaceAll(" ", "-")}`} download="BEBOERINFO-nr-104-september-2026.pdf">Last ned PDF</a>
            <Link className="latest-news-archive-link" href={`/arkiv/#${beboerinfoSectionId}`}>Se arkivet <span aria-hidden="true">→</span></Link>
          </div>
        </section>
        <section className="resident-info" id={sectionIds.practicalInfo} aria-labelledby="praktisk-tittel" tabIndex={-1}>
          <h2 id="praktisk-tittel">Praktisk for beboere</h2>
          <div className="practical-grid">
            <article className="practical-card">
              <span className="practical-icon" aria-hidden="true">❄</span>
              <h3>Brøyting og parkering</h3>
              <p>Borettslaget organiserer brøyting i boligfeltet. Bruk oppmerkede parkeringsplasser, og hold kjøreveier og snødeponier fri.</p>
            </article>
            <article className="practical-card">
              <span className="practical-icon" aria-hidden="true">⌂</span>
              <h3>Slettaelva grendehus</h3>
              <p>Grendehuset i boligfeltet har lokaler til møter, feiringer og andre arrangementer.</p>
              <a className="practical-action" href="https://slettaelvagrendehus.no/utleie/">Se leievilkår <span aria-hidden="true">↗</span></a>
            </article>
            <article className="practical-card">
              <span className="practical-icon" aria-hidden="true">♻</span>
              <h3>Avfall og sortering</h3>
              <p>Hos Remiks kan du finne tømmedager for adressen din og se hvordan avfallet skal sorteres.</p>
              <a className="practical-action" href="https://remiks.no/privat/tommekalender/">Tømmekalender hos Remiks <span aria-hidden="true">↗</span></a>
            </article>
            <article className="practical-card">
              <span className="practical-icon" aria-hidden="true">↗</span>
              <h3>Buss til og fra Slettaelva</h3>
              <p>Svipper har rutetabeller og reiseplanlegger for buss i Tromsø.</p>
              <a className="practical-action" href="https://svipper.no/meny/reise/">Planlegg reisen hos Svipper <span aria-hidden="true">↗</span></a>
            </article>
          </div>
        </section>
        <div className="board">
          <section id={sectionIds.notices} aria-labelledby="meldingstittel" tabIndex={-1}>
            <h2 id="meldingstittel">Meldinger fra styret</h2>
            <p className="notice-intro">Tidligere meldinger fra den gamle nettsiden. Datoer og frister kan være utløpt.</p>
            <div className="notice-list">
              {boardNotices.slice(0, 5).map((notice) => (
                <article className="notice-card" id={notice.id} key={notice.id} tabIndex={-1}>
                  <h3><Link href={`/meldinger/${notice.id}/`}>{notice.title}</Link></h3>
                  <time dateTime={notice.date}>{notice.dateLabel}</time>
                  <p>{notice.excerpt}</p>
                </article>
              ))}
            </div>
            <Link className="older-posts-link" href="/meldinger/eldre/">« Eldre innlegg</Link>
          </section>
          <section id={sectionIds.board} aria-labelledby="styretittel" tabIndex={-1}>
            <h2 id="styretittel">Kontakt styret</h2>
            <address className="postal-address">
              <strong>Postadresse</strong><br />
              Slettaelva borettslag<br />
              Postboks 6156 Stakkevollan<br />
              9291 Tromsø
            </address>
            <p className="section-status">Felles e-postadresse legges ut når videresendingen er testet.</p>
          </section>
          <section className="archive" id={sectionIds.archive} aria-labelledby="arkiv-tittel" tabIndex={-1}>
            <h2 id="arkiv-tittel">Arkiv</h2>
            <p id="nyhetsbrev" tabIndex={-1}>Beboerinfoer, reglement, vedtekter, årsmeldinger og annen informasjon.</p>
            <Link className="archive-entry-link" href="/arkiv/">Gå til arkivet</Link>
          </section>
        </div>
        <section className="resident-info" id={sectionIds.photos} aria-labelledby="bilder-tittel" tabIndex={-1}>
          <h2 id="bilder-tittel">Bilder</h2>
          <PhotoGallery />
        </section>
        <section className="resident-info about" id={sectionIds.about} aria-labelledby="om-tittel" tabIndex={-1}>
          <h2 id="om-tittel">Om Slettaelva borettslag</h2>
          <div>
            <p>Borettslaget ble stiftet 16. juli 1987 og ligger på Kvaløysletta, rundt 12 kilometer fra Tromsø sentrum. De 75 boligene i Kantarellvegen og Tirilbakken var klare for innflytting i 1988.</p>
            <p>Boligene fordeler seg på 7 toromsleiligheter på rundt 60 m², 13 treromsleiligheter på rundt 90 m² og 55 fireroms rekkehus på omtrent 110–130 m².</p>
            <p>Fra boligfeltet er det utsikt over Sandnessundet mot Tromsøya. Feltet har lekeplass og felles uteområder, med kort vei til skole, barnehager og lysløype.</p>
            <p>Organisasjonsnummeret er <a href="https://virksomhet.brreg.no/nb/oppslag/enheter/944528393">944 528 393 (Brønnøysundregistrene)</a>. Forretningsfører er <a href="https://www.bonord.no/">Boligbyggelaget Nord (Bonord)</a>.</p>
            <p>Du kan også finne informasjon fra borettslaget i gruppen <a href="https://www.facebook.com/groups/slettaelvaborettslag/">Slettaelva borettslag på Facebook</a>.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
