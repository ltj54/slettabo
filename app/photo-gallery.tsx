"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import winterPhoto from "./nordlys-vinter.webp";
import auroraHouse from "./nordlys-over-bolig.webp";
import rowHouse from "./rekkehus.webp";
import auroraNeighborhood from "./nordlys-boligfelt.webp";
import houseWithLights from "./bolig-med-lys.webp";
import visitPhoto from "./hus-med-besok.webp";

const photos = [
  { src: winterPhoto, alt: "Nordlys over snødekte boliger på Slettaelva" },
  { src: auroraHouse, alt: "Nordlys over et opplyst hus på Slettaelva" },
  { src: rowHouse, alt: "Gult rekkehus med balkong på Slettaelva" },
  { src: auroraNeighborhood, alt: "Grønt nordlys over boligfeltet" },
  { src: houseWithLights, alt: "Blå bolig med lysslynge langs taket" },
  { src: visitPhoto, alt: "Besøkende med hunder ved et blått hus i borettslaget" },
];

export default function PhotoGallery({ hero = false }: { readonly hero?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState(0);

  function move(offset: number) {
    setCurrent((index) => (index + offset + photos.length) % photos.length);
  }

  return (
    <>
      {hero ? (
        <div className="intro-photo" aria-hidden="true">
          <Image src={photos[0].src} alt="" fill priority sizes="100vw" />
        </div>
      ) : (
      <div className="photo-gallery">
        {photos.slice(1).map(({ src, alt }, index) => (
          <button className="photo-trigger" key={alt} type="button" onClick={(event) => {
            trigger.current = event.currentTarget;
            setCurrent(index + 1);
            dialog.current?.showModal();
          }}>
            <Image src={src} alt={`Vis i stort format: ${alt}`} loading="lazy" />
          </button>
        ))}
      </div>
      )}
      <dialog className="photo-dialog" ref={dialog} aria-label="Bildevisning" onClose={() => trigger.current?.focus()} onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
        <div className="photo-stage">
          <Image src={photos[current].src} alt={photos[current].alt} sizes="94vw" />
          <button className="photo-arrow photo-arrow-previous" type="button" aria-label="Forrige bilde" onClick={() => move(-1)}>←</button>
          <button className="photo-arrow photo-arrow-next" type="button" aria-label="Neste bilde" onClick={() => move(1)}>→</button>
        </div>
        <div className="photo-caption">
          <p aria-live="polite"><span>{current + 1} av {photos.length}</span>{photos[current].alt}</p>
          <button className="photo-close" type="button" onClick={() => dialog.current?.close()}>Lukk</button>
        </div>
      </dialog>
    </>
  );
}
