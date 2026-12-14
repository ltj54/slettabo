import type { Metadata } from "next";
import SiteFooter from "../../site-footer";
import SiteHeader, { sectionIds } from "../../site-header";

export const metadata: Metadata = {
  title: "Reglement – Slettabo",
  description: "Regler for husorden, dyrehold, parkering og bygningsmessige endringer i Slettaelva borettslag.",
};

const rulesPdf = "https://ds.garanti.no/proxy/vitec/MSGAR/1c44e7ba-4ae8-4310-8edf-d8780985b552/document/28149215988440/5";

export default function RulesPage() {
  return (
    <>
      <SiteHeader archiveCurrent="location" />
      <main className="shell" id={sectionIds.content} tabIndex={-1}>
        <div className="archive-heading">
          <h1>Reglement</h1>
          <p>Husordensregler for Slettaelva borettslag. Teksten nedenfor er skrevet ut fra reglementet på den tidligere nettsiden, med overskrifter og språk tilpasset den nye siden.</p>
          <a className="intro-link" href={rulesPdf}>Se PDF-versjonen (vedtatt 2005, endret 2013)</a>
        </div>
        <section className="rules-notice" aria-label="Merknad om versjon">
          <p><strong>Arbeidsutkast:</strong> Grunnteksten oppgir at reglementet ble vedtatt 3. mai 2005 og endret 17. april 2013. Den omtaler også vedtak fra 2014 og 2015. Styret må bekrefte at dette er en fullstendig og gjeldende samlet versjon før teksten regnes som endelig.</p>
        </section>
        <div className="rules-content">
          <section className="resident-info" aria-labelledby="formaal">
            <h2 id="formaal">Formål</h2>
            <p>Slettaelva borettslag har 75 boliger. Hver andelseier har bruksrett til en bolig på borettslagets eiendom. Reglene skal bidra til gode naboforhold og sikre orden, ro og trygghet i hjemmet.</p>
          </section>
          <section className="resident-info" aria-labelledby="plikter">
            <h2 id="plikter">Andelseierens ansvar</h2>
            <p>Andelseieren skal følge reglene og sørge for at husstanden og besøkende også gjør det. Brudd på reglene kan regnes som brudd på borettslagets vedtekter og føre til reaksjoner.</p>
          </section>
          <section className="resident-info" aria-labelledby="ro-stoy-rus">
            <h2 id="ro-stoy-rus">Nattero, støy og rus</h2>
            <p>Det skal være ro i og utenfor boligen fra kl. 23.00 til 07.00 på hverdager, og fra kl. 23.00 til 10.00 på lørdager, søndager og helligdager. Musikkundervisning og øving krever særskilt avtale med styret og samtykke fra naboer som kan bli berørt. Støy som åpenbart sjenerer naboene, er ikke tillatt uansett tidspunkt.</p>
            <p>Beboere og besøkende skal opptre slik at de ikke skaper utrygghet i bomiljøet. Grunnteksten sier at bruk av ulovlige rusmidler eller andre lovstridige forhold i boligen kan føre til at bruksretten sies opp.</p>
          </section>
          <section className="resident-info" aria-labelledby="avfall">
            <h2 id="avfall">Søppel og avfall</h2>
            <p>Alt avfall skal legges i dunk. Andelseieren har ansvar for å ta vare på og rengjøre dunkene sine. De skal plasseres slik at de er til minst mulig sjenanse, i tråd med kommunale bestemmelser.</p>
            <p>Området som naturlig hører til boligen, skal holdes fritt for søppel og skrot og rent nok til å unngå skadedyr. Det er forbudt å forurense fellesarealene.</p>
          </section>
          <section className="resident-info" aria-labelledby="snorydding">
            <h2 id="snorydding">Snørydding</h2>
            <p>Andelseieren har ansvar for snørydding innenfor området som naturlig hører til boligen. Ansvaret omfatter også veranda og flatt tak over inngangspartiet.</p>
          </section>
          <section className="resident-info" aria-labelledby="husdyr">
            <h2 id="husdyr">Husdyrhold</h2>
            <p>Dyrehold er bare tillatt etter søknad, i tråd med vedtektene. Andelseieren er ansvarlig for skade som husdyr i husstanden eller hos besøkende påfører personer eller eiendom, og skal straks fjerne ekskrementer etter dyret.</p>
            <p>Hunder skal føres i bånd på borettslagets område. Hundeeiere må følge politivedtektene og reglene om båndtvang. Ved berettigede klager på dyrehold, for eksempel på grunn av frykt, støy eller lukt, kan styret kreve at dyret fjernes. Styret vurderer om klagen er berettiget. Andelseierne skal følge endringer i reglene om dyrehold som generalforsamlingen vedtar.</p>
          </section>
          <section className="resident-info" aria-labelledby="parkering">
            <h2 id="parkering">Parkering</h2>
            <p>Hver andelseier har krav på én parkeringsplass i egen carport. Gjesteplasser skal brukes til gjesteparkering og ikke til permanent parkering. Parkering på et område som naturlig hører til boligen, kan i særskilte tilfeller tillates etter søknad dersom den ikke hindrer brøyting eller ferdsel.</p>
            <p>Permanent parkering utover én bil i carport krever skriftlig godkjenning fra styret. Utenfor egen carport er det ikke tillatt å oppbevare uregistrerte kjøretøy, campingvogner, tilhengere, båter eller lignende. Ved brudd kan styret bestille borttauing for andelseierens regning.</p>
          </section>
          <section className="resident-info" aria-labelledby="egenkontroll">
            <h2 id="egenkontroll">Egenkontroll</h2>
            <p>Som del av borettslagets HMS- og egenkontroll skal andelseieren én gang i året fylle ut eller besvare egenkontrollskjemaet og returnere det til borettslaget.</p>
          </section>
          <section className="resident-info" aria-labelledby="byggendringer">
            <h2 id="byggendringer">Bygningsmessige endringer</h2>
            <p>Endringer som går utover vanlig forvaltning og vedlikehold, kan kreve godkjenning med minst to tredjedels flertall på generalforsamlingen. Eksempler i grunnteksten er nye vinduer eller takvinduer, utvidelse av yttervegg, tilbygg og arker, gjenbygging av carport, uteboder over 5 m² og plattinger over 15 m². Listen er ikke fullstendig. Ved tvil skal andelseieren kontakte styret.</p>
            <h3>Søknad og behandling</h3>
            <p>Søknad om bygningsmessige endringer skal sendes til styret i god tid før arbeidet planlegges. Styret forbereder saken for ordinær generalforsamling. Berørte naboer skal få anledning til å uttale seg.</p>
            <p>Søknaden skal minst inneholde:</p>
            <ol>
              <li>En beskrivelse av tiltaket og en egnet tegning.</li>
              <li>Opplysninger og dokumentasjon om hvem som skal utføre arbeidet og vedkommendes kvalifikasjoner.</li>
              <li>Planlagt oppstart og forventet varighet.</li>
            </ol>
            <h3>Kommunal søknad og befaring</h3>
            <p>Mange tiltak krever også kommunal godkjenning. Når et tiltak på borettslagets eiendom skal søkes godkjent av kommunen, må borettslaget stå som søker. Styret sender søknaden etter behandling i generalforsamlingen. Andelseieren dekker kommunale gebyrer uansett utfall. Kommunal godkjenning må foreligge før arbeidet starter.</p>
            <p>Andelseieren skal også dekke kostnaden for befaring utført av en bygningssakkyndig konsulent. Styret bestiller befaringen. Tiltaket er ikke endelig godkjent før styret har behandlet og godkjent rapporten. Styret kan bestille utbedring av mangler for andelseierens regning.</p>
          </section>
          <section className="resident-info" aria-labelledby="enkle-tiltak">
            <h2 id="enkle-tiltak">Tiltak styret kan behandle</h2>
            <p>Grunnteksten sier at blant annet flaggstenger (unntatt balkongflagg), antenner, parabolanlegg, skilt, tørkestativ, varmepumper og vifter krever skriftlig godkjenning fra styret. Styret kan også behandle søknader om uteboder, lekehus og plattinger innenfor grensene på henholdsvis 5 m² og 15 m², samt fastmonterte griller og lignende.</p>
            <p>Grunnteksten viser til en fullmakt for de siste loftene som skulle innredes, og til generalforsamlingsvedtak fra 2013, 2014 og 2015 om innvendige tiltak, luftebalkonger og utvidelse av veranda. Omfanget av disse fullmaktene og om de fortsatt gjelder, må bekreftes av styret. Andelseieren dekker kommunale behandlingsgebyrer.</p>
          </section>
          <section className="resident-info" aria-labelledby="unntak">
            <h2 id="unntak">Enklere arbeider</h2>
            <p>Vanlig innvendig vedlikehold, oppussing, utskifting av kjøkken- eller baderomsinnredning, flytting av ikke-bærende innervegger og innsetting av innvendige dører krever normalt ikke godkjenning fra generalforsamlingen eller søknad til styret. Arbeidet skal likevel følge gjeldende byggekrav, særlig kravene til fuktsikring i våtrom.</p>
            <p>Enkle lekeapparater kan settes opp på egen plen uten søknad dersom berørte naboer samtykker. Trampoliner skal ha sikring, og lekeutstyr skal plasseres og vedlikeholdes slik at det ikke utgjør fare.</p>
          </section>
        </div>
      </main>
      <SiteFooter back="archive" />
    </>
  );
}
