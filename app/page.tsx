const sectionIds = {
  top: "topp",
  content: "innhold",
  practicalInfo: "praktisk",
  notices: "meldinger",
  archive: "arkiv",
  photos: "bilder",
  board: "styret",
  about: "om-borettslaget",
} as const;

export default function Home() {
  return (
    <>
      <a className="skip" href={`#${sectionIds.content}`}>Hopp til innhold</a>
      <header className="header" id={sectionIds.top} tabIndex={-1}>
        <nav aria-label="Hovedmeny" className="shell navigation">
          <a className="identity" href={`#${sectionIds.top}`}>Slettabo</a>
          <ul>
            <li><a href={`#${sectionIds.practicalInfo}`}>Praktisk info</a></li>
            <li><a href={`#${sectionIds.notices}`}>Meldinger</a></li>
            <li><a href={`#${sectionIds.archive}`}>Arkiv</a></li>
            <li><a href={`#${sectionIds.photos}`}>Bilder</a></li>
            <li><a href={`#${sectionIds.board}`}>Styret</a></li>
          </ul>
        </nav>
      </header>
      <main className="shell" id={sectionIds.content} tabIndex={-1}>
        <section className="intro" aria-labelledby="sidetittel">
          <div className="intro-content">
            <p className="draft">Forhåndsvisning</p>
            <h1 id="sidetittel">Informasjon for beboere</h1>
            <p className="intro-summary">Praktisk informasjon, beskjeder fra styret og nyhetsbrev for beboere i Slettaelva borettslag.</p>
            <a className="intro-link" href={`#${sectionIds.practicalInfo}`}>Se praktisk info</a>
          </div>
          <div className="intro-placeholder">[Bilde kommer]</div>
        </section>
        <section className="resident-info" id={sectionIds.practicalInfo} aria-labelledby="praktisk-tittel" tabIndex={-1}>
          <h2 id="praktisk-tittel">Praktisk for beboere</h2>
          <div className="practical-grid">
            <div>
              <h3>Brøyting og parkering</h3>
              <p>Borettslaget organiserer brøyting i boligfeltet. Bruk oppmerkede parkeringsplasser, og hold kjøreveier og snødeponier fri.</p>
            </div>
            <div>
              <h3>Slettaelva grendehus</h3>
              <p>Grendehuset i boligfeltet har lokaler til møter, feiringer og andre arrangementer.</p>
              <a href="https://slettaelvagrendehus.no/utleie/">Se leievilkår hos grendehuset</a>
            </div>
            <div>
              <h3>Avfall og sortering</h3>
              <p>Hos Remiks kan du finne tømmedager for adressen din og se hvordan avfallet skal sorteres.</p>
              <a href="https://remiks.no/privat/tommekalender/">Tømmekalender hos Remiks</a>
            </div>
            <div>
              <h3>Buss til og fra Slettaelva</h3>
              <p>Svipper har rutetabeller og reiseplanlegger for buss i Tromsø.</p>
              <a href="https://svipper.no/meny/reise/">Planlegg reisen hos Svipper</a>
            </div>
          </div>
        </section>
        <div className="board">
          <section id={sectionIds.notices} aria-labelledby="meldingstittel" tabIndex={-1}>
            <h2 id="meldingstittel">Meldinger fra styret</h2>
            <p>Innkallinger til generalforsamlinger og andre beskjeder fra styret.</p>
            <p className="section-status">Ingen meldinger lagt ut ennå</p>
          </section>
          <section id={sectionIds.board} aria-labelledby="styretittel" tabIndex={-1}>
            <h2 id="styretittel">Kontakt styret</h2>
            <p>Her kommer kontaktinformasjon til styret i borettslaget.</p>
            <p className="section-status">Kontaktinformasjon kommer</p>
          </section>
        </div>
        <section className="resident-info archive" id={sectionIds.archive} aria-labelledby="arkiv-tittel" tabIndex={-1}>
          <h2 id="arkiv-tittel">Arkiv</h2>
          <p>Dokumenter legges ut etter gjennomgang.</p>
          <ul className="archive-list">
            <li id="nyhetsbrev" tabIndex={-1}>Beboerinfoer</li>
            <li>Reglement</li>
            <li>Vedtekter</li>
            <li>Årsmeldinger</li>
            <li>Annen informasjon</li>
          </ul>
        </section>
        <section className="resident-info" id={sectionIds.photos} aria-labelledby="bilder-tittel" tabIndex={-1}>
          <h2 id="bilder-tittel">Bilder</h2>
          <p>Her kommer godkjente bilder av boligene og fellesområdene.</p>
        </section>
        <section className="resident-info about" id={sectionIds.about} aria-labelledby="om-tittel" tabIndex={-1}>
          <h2 id="om-tittel">Om Slettaelva borettslag</h2>
          <div>
            <p>Borettslaget ligger på Kvaløysletta, rundt 12 kilometer fra Tromsø sentrum. De 75 boligene i Kantarellvegen og Tirilbakken var klare for innflytting i 1988.</p>
            <p>Boligene fordeler seg på 7 toromsleiligheter på rundt 60 m², 13 treromsleiligheter på rundt 90 m² og 55 fireroms rekkehus på omtrent 110–130 m².</p>
            <p>Fra boligfeltet er det utsikt over Sandnessundet mot Tromsøya. Feltet har lekeplass og felles uteområder, med kort vei til skole, barnehager og lysløype.</p>
            <p>Du kan også finne informasjon fra borettslaget i gruppen <a href="https://www.facebook.com/groups/slettaelvaborettslag/">Slettaelva borettslag på Facebook</a>.</p>
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <a href={`#${sectionIds.about}`}>Slettaelva borettslag</a>
        <a href={`#${sectionIds.top}`}>Til toppen</a>
      </footer>
    </>
  );
}
