import type { Metadata } from "next";
import PhotoGallery from "../photo-gallery";
import SiteFooter from "../site-footer";
import SiteHeader, { sectionIds } from "../site-header";

export const metadata: Metadata = {
  title: "Bilder – Slettabo",
  description: "Bilder av boligene, fellesområdene og nærområdet på Slettaelva.",
};

export default function BilderPage() {
  return (
    <>
      <SiteHeader currentPath="/bilder/" />
      <main className="shell" id={sectionIds.content} tabIndex={-1}>
        <section className="resident-info" aria-labelledby="bildegalleri-tittel">
          <h1 id="bildegalleri-tittel">Bilder</h1>
          <p>Se boliger, fellesområder og nærområdet på Slettaelva.</p>
          <PhotoGallery />
        </section>
      </main>
      <SiteFooter back="home" />
    </>
  );
}
