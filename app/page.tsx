export default function Home() {
  return (
    <>
      <a className="skip" href="#innhold">Hopp til innhold</a>
      <header className="header" id="topp" tabIndex={-1}>
        <nav aria-label="Hovedmeny" className="shell navigation">
          <a className="identity" href="#topp">Slettabo</a>
          <ul>
            <li><a href="#praktisk">Praktisk info</a></li>
            <li><a href="#meldinger">Meldinger</a></li>
            <li><a href="#arkiv">Arkiv</a></li>
            <li><a href="#styret">Styret</a></li>
          </ul>
        </nav>
      </header>
      <main className="shell" id="innhold" tabIndex={-1}>
        <section className="intro" aria-labelledby="sidetittel">
          <div className="intro-content">
            <p className="draft">Forhåndsvisning</p>
            <h1 id="sidetittel">Informasjon for beboere</h1>
            <p className="intro-summary">Praktisk informasjon, beskjeder fra styret og nyhetsbrev for beboere i Slettaelva borettslag.</p>
            <a className="intro-link" href="#praktisk">Se praktisk info</a>
          </div>
          <div className="intro-placeholder">[Bilde kommer]</div>
        </section>
        <section className="resident-info" id="praktisk" aria-labelledby="praktisk-tittel" tabIndex={-1}>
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
          <section id="meldinger" aria-labelledby="meldingstittel" tabIndex={-1}>
            <h2 id="meldingstittel">Meldinger fra styret</h2>
            <p>Innkallinger til generalforsamlinger og andre beskjeder fra styret.</p>
            <p className="section-status">Ingen meldinger lagt ut ennå</p>
          </section>
          <section id="styret" aria-labelledby="styretittel" tabIndex={-1}>
            <h2 id="styretittel">Kontakt styret</h2>
            <p>Her kommer kontaktinformasjon til styret i borettslaget.</p>
            <p className="section-status">Kontaktinformasjon kommer</p>
          </section>
        </div>
        <section className="resident-info archive" id="arkiv" aria-labelledby="arkiv-tittel" tabIndex={-1}>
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
        <section className="resident-info about" id="om-borettslaget" aria-labelledby="om-tittel" tabIndex={-1}>
          <h2 id="om-tittel">Om Slettaelva borettslag</h2>
          <div>
            <p>Borettslaget ligger på Kvaløysletta i Tromsø og har 75 boliger i Kantarellvegen og Tirilbakken. De fleste er rekkehus.</p>
            <p>Boligfeltet har lekeplass og felles uteområder. Fra området er det kort vei til skole, barnehager og lysløype.</p>
            <p>Du kan også finne informasjon fra borettslaget i gruppen <a href="https://www.facebook.com/groups/slettaelvaborettslag/">Slettaelva borettslag på Facebook</a>.</p>
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <a href="#om-borettslaget">Slettaelva borettslag</a>
        <a href="#topp">Til toppen</a>
      </footer>
    </>
  );
}
