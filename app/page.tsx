export default function Home() {
  return (
    <>
      <a className="skip" href="#innhold">Hopp til innhold</a>
      <header className="header" id="topp">
        <nav aria-label="Hovedmeny" className="shell navigation">
          <a className="identity" href="#topp">
            <span className="identity-mark" aria-hidden="true" />
            <span>Slettabo</span>
          </a>
          <ul>
            <li><a href="#meldinger">Meldinger</a></li>
            <li><a href="#nyhetsbrev">Nyhetsbrev</a></li>
            <li><a href="#styret">Styret</a></li>
          </ul>
        </nav>
      </header>
      <main className="shell" id="innhold" tabIndex={-1}>
        <section className="intro" aria-labelledby="sidetittel">
          <div className="intro-content">
            <p className="draft">Forhåndsvisning</p>
            <h1 id="sidetittel">For beboerne<br className="intro-break" />{" "}i Slettabo</h1>
            <p className="intro-summary">Beskjeder fra styret, nyhetsbrev og kontaktinformasjon samlet på ett sted.</p>
            <a className="intro-link" href="#meldinger">
              Se meldinger <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="intro-placeholder">[Bilde kommer]</div>
        </section>
        <div className="board">
          <section id="meldinger" aria-labelledby="meldingstittel">
            <span className="section-icon section-icon--notice" aria-hidden="true" />
            <h2 id="meldingstittel">Meldinger fra styret</h2>
            <p>Innkallinger til generalforsamlinger og andre beskjeder fra styret.</p>
            <p className="section-status">Ingen meldinger lagt ut ennå</p>
          </section>
          <section id="nyhetsbrev" aria-labelledby="brevtittel">
            <span className="section-icon section-icon--letter" aria-hidden="true" />
            <h2 id="brevtittel">Nyhetsbrev</h2>
            <p>Et arkiv der du kan finne igjen borettslagets nyhetsbrev.</p>
            <p className="section-status">Ingen nyhetsbrev lagt ut ennå</p>
          </section>
          <section id="styret" aria-labelledby="styretittel">
            <span className="section-icon section-icon--contact" aria-hidden="true" />
            <h2 id="styretittel">Kontakt styret</h2>
            <p>Her kommer kontaktinformasjon til styret i borettslaget.</p>
            <p className="section-status">Kontaktinformasjon kommer</p>
          </section>
        </div>
      </main>
      <footer className="shell footer">
        <span>Slettabo borettslag</span>
        <a href="#topp">Til toppen <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}
