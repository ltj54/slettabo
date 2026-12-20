import Link from "next/link";
import PhotoGallery from "./photo-gallery";
import { beboerinfoSectionId, latestBeboerinfo } from "./beboerinfo";
import { parkingRules, wasteRules } from "./resident-rules";
import boardNotices from "./styremeldinger.json";
import SiteFooter from "./site-footer";
import SiteHeader, { sectionIds } from "./site-header";

export default function Home() {
  return (
    <>
      <SiteHeader home />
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
              <h3>Brøyting</h3>
              <p>Borettslaget organiserer brøyting i boligfeltet.</p>
            </article>
            <article className="practical-card">
              <h3>Parkering</h3>
              {parkingRules.map((rule) => <p key={rule}>{rule}</p>)}
            </article>
            <article className="practical-card">
              <span className="practical-icon" aria-hidden="true">⌂</span>
              <h3>Slettaelva grendehus</h3>
              <p>Grendehuset i boligfeltet har lokaler til møter, feiringer og andre arrangementer.</p>
              <p>Samtlige andelseiere i Slettaelva borettslag eier en andel i Slettaelva grendehus, og så lenge årsavgift betales av den enkelte, har de rett til å leie lokalet til fordelaktige priser.</p>
              <a className="practical-action" href="https://slettaelvagrendehus.no/utleie/">Se leievilkår <span aria-hidden="true">↗</span></a>
            </article>
            <article className="practical-card">
              <span className="practical-icon" aria-hidden="true">♻</span>
              <h3>Avfall og sortering</h3>
              {wasteRules.map((rule) => <p key={rule}>{rule}</p>)}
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
          <section className="home-notices" id={sectionIds.notices} aria-labelledby="meldingstittel" tabIndex={-1}>
            <h2 id="meldingstittel">Meldinger fra styret</h2>
            <p className="notice-intro">Tidligere meldinger fra den gamle nettsiden. Datoer og frister kan være utløpt.</p>
            <div className="notice-list">
              {boardNotices.slice(0, 3).map((notice) => (
                <article className="notice-card" id={notice.id} key={notice.id} tabIndex={-1}>
                  <h3><Link href={`/meldinger/${notice.id}/`}>{notice.title}</Link></h3>
                  <time dateTime={notice.date}>{notice.dateLabel}</time>
                  <p>{notice.excerpt}</p>
                </article>
              ))}
            </div>
            <Link className="older-posts-link" href="/meldinger/">Se alle meldinger</Link>
          </section>
          <section id={sectionIds.board} aria-labelledby="styretittel" tabIndex={-1}>
            <h2 id="styretittel">Kontakt styret</h2>
            <address className="postal-address">
              <strong>Forretningsadresse</strong><br />
              Slettaelva borettslag<br />
              c/o Geir Fenes<br />
              Tirilbakken 3<br />
              9102 Kvaløysletta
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
          <PhotoGallery preview />
          <p className="gallery-link"><Link href="/bilder/">Se alle bildene fra Slettaelva</Link></p>
        </section>
        <section className="resident-info about" id={sectionIds.about} aria-labelledby="om-tittel" tabIndex={-1}>
          <h2 id="om-tittel">Om Slettaelva borettslag</h2>
          <div>
            <p>Slettaelva borettslag har 75 boliger på Kvaløysletta med utsikt over Sandnessundet mot Tromsøya.</p>
            <p><Link href="/om-borettslaget/">Les mer om borettslaget</Link></p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
