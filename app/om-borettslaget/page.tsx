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
          <p>Bebyggelsen består hovedsakelig av fireroms rekkehus som ligger to og to sammen. Noen bygg har toroms- og treromsleiligheter i hver sin etasje. Alle boligene har egen carport. Fireromsboligene har to bad og loft, og de fleste loftene er innredet av andelseierne.</p>
          <h2>Nærområdet</h2>
          <p>Fra boligfeltet er det utsikt over Sandnessundet mot Tromsøya, nordover mot Grøtsundet og sørover mot Malangen og Balsfjorden. Feltet har en sentral lekeplass, store fellesområder, grendehus og flere gapahuker bygd på dugnad.</p>
          <p>Det er kort vei til barnehager, Slettaelva barneskole, Kvaløysletta ungdomsskole og lysløypa. På Kvaløysletta finnes også butikker, legekontor og andre nærtilbud. Kvaløya Sportsklubb har blant annet fotball og svømming.</p>
          <p><a href="https://svipper.no/meny/reise/">Planlegg bussreisen hos Svipper</a>.</p>
          <p>Organisasjonsnummeret er <a href="https://virksomhet.brreg.no/nb/oppslag/enheter/944528393">944 528 393 (Brønnøysundregistrene)</a>. Forretningsfører er <a href="https://www.bonord.no/">Boligbyggelaget Nord (Bonord)</a>.</p>
          <p>Du kan også finne informasjon fra borettslaget i gruppen <a href="https://www.facebook.com/groups/slettaelvaborettslag/">Slettaelva borettslag på Facebook</a>.</p>
        </article>
      </main>
      <SiteFooter back="home" />
    </>
  );
}
