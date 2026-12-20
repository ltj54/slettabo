import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Metadata } from "next";
import PhotoGallery from "../photo-gallery";
import SiteFooter from "../site-footer";
import SiteHeader, { sectionIds } from "../site-header";

export const metadata: Metadata = {
  title: "Bilder – Slettabo",
  description: "Bilder av boligene, fellesområdene og nærområdet på Slettaelva.",
};

const draftAlbum = [
  { filename: "IMG_0145.webp", alt: "To personer ved en blå bod" },
  { filename: "IMG_1793.webp", alt: "Folk samlet ved lekeplassen i boligfeltet" },
  { filename: "IMG_1838.webp", alt: "En person på veien ved en grønn bolig" },
  { filename: "IMG_3545.webp", alt: "Huskestativ på lekeplassen med personer i bakgrunnen" },
];

async function getDraftPhotos() {
  if (process.env.NODE_ENV !== "development") return [];

  const folder = join(process.cwd(), "private", "bilder", "slettabobilder-2026-12-20", "webutkast");
  const results = await Promise.allSettled(draftAlbum.map(async ({ filename, alt }) => {
    const bytes = await readFile(join(folder, filename));
    return { alt, src: { src: `data:image/webp;base64,${bytes.toString("base64")}`, width: 1400, height: 1050 } };
  }));

  return results.flatMap((result) => result.status === "fulfilled" ? [result.value] : []);
}

export default async function BilderPage() {
  const draftPhotos = await getDraftPhotos();

  return (
    <>
      <SiteHeader currentPath="/bilder/" />
      <main className="shell" id={sectionIds.content} tabIndex={-1}>
        <section className="resident-info" aria-labelledby="bildegalleri-tittel">
          <h1 id="bildegalleri-tittel">Bilder</h1>
          <p>Se boliger, fellesområder og nærområdet på Slettaelva.</p>
          {draftPhotos.length > 0 && <p>Dette lokale utkastet inneholder også bilder som skal vurderes før publisering.</p>}
          <PhotoGallery draftPhotos={draftPhotos} />
        </section>
      </main>
      <SiteFooter back="home" />
    </>
  );
}
