import type { Metadata } from "next";
import SiteFooter from "../site-footer";
import SiteHeader, { sectionIds } from "../site-header";

export const metadata: Metadata = {
  title: "Om Slettaelva borettslag – Slettabo",
  description: "Om boligfeltet og fellesområdene på Kvaløysletta.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="shell notice-page" id={sectionIds.content} tabIndex={-1}>
        <article className="notice-article">
          <h1>Om Slettaelva borettslag</h1>
          <p>Borettslaget ble stiftet 16. juli 1987 og ligger på Kvaløysletta, rundt 12 kilometer fra Tromsø sentrum. De 75 boligene i Kantarellvegen og Tirilbakken var klare for innflytting i 1988.</p>
          <p>Boligene fordeler seg på 7 toromsleiligheter på rundt 60 m², 13 treromsleiligheter på rundt 90 m² og 55 fireroms rekkehus på omtrent 110–130 m².</p>
          <p>Fra boligfeltet er det utsikt over Sandnessundet mot Tromsøya. Feltet har lekeplass og felles uteområder, med kort vei til skole, barnehager og lysløype.</p>
          <p>Organisasjonsnummeret er <a href="https://virksomhet.brreg.no/nb/oppslag/enheter/944528393">944 528 393 (Brønnøysundregistrene)</a>. Forretningsfører er <a href="https://www.bonord.no/">Boligbyggelaget Nord (Bonord)</a>.</p>
          <p>Du kan også finne informasjon fra borettslaget i gruppen <a href="https://www.facebook.com/groups/slettaelvaborettslag/">Slettaelva borettslag på Facebook</a>.</p>
        </article>
      </main>
      <SiteFooter back="home" />
    </>
  );
}
