export default function Home() {
  return (
    <>
      <a className="skip" href="#innhold">Hopp til innhold</a>
      <header className="header">
        <nav aria-label="Hovedmeny" className="shell navigation">
          <a className="identity" href="#innhold">Slettabo</a>
          <ul>
            <li><a href="#meldinger">Meldinger</a></li>
            <li><a href="#nyhetsbrev">Nyhetsbrev</a></li>
            <li><a href="#styret">Styret</a></li>
          </ul>
        </nav>
      </header>
      <main className="shell" id="innhold" tabIndex={-1}>
        <section className="intro" aria-labelledby="sidetittel">
          <p className="draft">Forhåndsvisning · ikke i drift</p>
          <h1 id="sidetittel">For beboerne</h1>
          <p>Her samler vi beskjeder fra styret og nyhetsbrev som du kan finne igjen senere.</p>
        </section>
        <div className="board">
          <section id="meldinger" aria-labelledby="meldingstittel">
            <h2 id="meldingstittel">Meldinger fra styret</h2>
            <p>Innkallinger til generalforsamlinger og andre beskjeder får plass her. Ingen meldinger er lagt inn i skissen.</p>
          </section>
          <section id="nyhetsbrev" aria-labelledby="brevtittel">
            <h2 id="brevtittel">Nyhetsbrev</h2>
            <p>Her kommer arkivet for borettslagets nyhetsbrev. Ingen nyhetsbrev er lagt inn i skissen.</p>
          </section>
          <section id="styret" aria-labelledby="styretittel">
            <h2 id="styretittel">Kontakt styret</h2>
            <p>Kontaktinformasjonen legges inn når styrets e-postadresse er klar og testet.</p>
          </section>
        </div>
      </main>
      <footer className="shell footer">Slettabo · Utkast til borettslagets nettside</footer>
    </>
  );
}
