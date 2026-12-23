import Link from "next/link";
import PhotoGallery from "./photo-gallery";
import { beboerinfoSectionId, latestBeboerinfo } from "./beboerinfo";
import CopyEmail from "./copy-email";
import { parkingRules, wasteRules } from "./resident-rules";
import boardNotices from "./styremeldinger.json";
import SiteFooter from "./site-footer";
import SiteHeader, { sectionIds } from "./site-header";
import { siteBasePath, sitePath } from "./site-path";

export default function Home() {
  const featuredNotice = boardNotices.find((notice) => notice.featured);
  const otherNotices = boardNotices.filter((notice) => notice !== featuredNotice);

  return (
    <>
      <SiteHeader home />
      <main className="shell" id={sectionIds.content} tabIndex={-1}>
        <section className="intro" aria-labelledby="sidetittel">
          <PhotoGallery hero />
          <div className="intro-content">
            {siteBasePath && <p className="draft">Forhåndsvisning</p>}
            <h1 id="sidetittel">Informasjon for beboere</h1>
            <p className="intro-summary">Praktisk informasjon, beskjeder fra styret og nyhetsbrev for beboere i Slettaelva borettslag.</p>
            <div className="intro-actions">
              <a className="intro-link" href={`#${sectionIds.practicalInfo}`}>Se praktisk info</a>
              <Link className="archive-entry-link" href="/arkiv/reglement/">Se borettslagets reglement</Link>
            </div>
          </div>
        </section>
        {featuredNotice && (
          <section className="latest-news featured-notice" aria-labelledby="fremhevet-styremelding">
            <div>
              <p className="latest-news-label">Melding fra styret</p>
              <h2 id="fremhevet-styremelding">{featuredNotice.title}</h2>
              <p>{featuredNotice.excerpt}</p>
            </div>
            <Link className="latest-news-archive-link" href={`/meldinger/${featuredNotice.id}/`}>
              Les hele meldingen og se eksempel på fullmakt <span aria-hidden="true">→</span>
            </Link>
          </section>
        )}
        <section className="latest-news" aria-labelledby="siste-beboerinfo">
          <div>
            <p className="latest-news-label">Siste utgave</p>
            <h2 id="siste-beboerinfo">{latestBeboerinfo.title}</h2>
          </div>
          <div className="latest-news-actions">
            <a className="latest-news-action" href={sitePath(`/dokumenter/${latestBeboerinfo.filename.replaceAll(" ", "-")}`)} download="BEBOERINFO-nr-104-september-2026.pdf">Last ned PDF</a>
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
              <p>Det er viktig for tilfredsstillende brøyting at det ikke står biler parkert på gjesteparkeringene og utenom de godkjente parkeringsplassene ved hvert hus. Dersom brøyting skal kunne foregå ryddig for seg kan det ikke etableres platter/hekker eller annet som skaper vansker for brøytingen. Her er det viktig å huske at det må tas hensyn til sikkerhetsavstand fra brøyteskjæret på 1-2 meter avhengig av forholdene. Vær oppmerksom på at eventuelle brøyteskader på busker og gjerder er på eget ansvar dersom disse er anlagt slik at de kommer i veien for brøytingen.</p>
              <p>Det er ikke tillatt å parkere biler eller annet som er til hinder for brøyting på gjesteparkering eller der det er snødeponi vinterstid. Det forekommer at det parkeres delvis utenfor egen carport på en slik måte at brøyting blir vanskelig eller umulig på grunn av den sikkerhetsavstanden brøyter må ha fra brøyteskjæret. Forsøk derfor å få biler helt inn i carporten og ikke parker på utsiden av carport/på veiskulder.</p>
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
              <p>Remiks tømmer hver uke i henhold til tømmekalender hvis dunken trekkes frem til veiskulder. Renovasjonsgebyret pr dunk øker vesentlig dersom dunken trekkes frem og tømmes oftere enn 36 ganger i året. Det er derfor viktig å ikke dra ut dunken til veikanten om den kan stå en uke til, dvs om dunken er halvfull eller mindre på tømmedag.</p>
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
            <p className="notice-intro">Datoer og frister i eldre meldinger kan være utløpt.</p>
            <div className="notice-list">
              {otherNotices.slice(0, 3).map((notice) => (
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
            <CopyEmail email="post@slettabo.no" />
            <address className="postal-address">
              <strong>Forretningsadresse</strong><br />
              Slettaelva borettslag<br />
              c/o Geir Fenes<br />
              Tirilbakken 3<br />
              9102 Kvaløysletta
            </address>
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
