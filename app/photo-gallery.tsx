"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import winterPhoto from "./nordlys-vinter.webp";
import auroraHouse from "./nordlys-over-bolig.webp";
import rowHouse from "./rekkehus.webp";
import auroraNeighborhood from "./nordlys-boligfelt.webp";
import houseWithLights from "./bolig-med-lys.webp";

const photos = [
  { src: winterPhoto, alt: "Nordlys over snødekte boliger på Slettaelva" },
  { src: auroraHouse, alt: "Nordlys over et opplyst hus på Slettaelva" },
  { src: rowHouse, alt: "Gult rekkehus med balkong på Slettaelva" },
  { src: auroraNeighborhood, alt: "Grønt nordlys over boligfeltet" },
  { src: houseWithLights, alt: "Blå bolig med lysslynge langs taket" },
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
      <div className={hero ? "intro-photo" : "photo-gallery"}>
        {(hero ? photos.slice(0, 1) : photos).map(({ src, alt }, index) => (
          <button className="photo-trigger" key={alt} type="button" onClick={(event) => {
            trigger.current = event.currentTarget;
            setCurrent(index);
            dialog.current?.showModal();
          }}>
            <Image src={src} alt={`Vis i stort format: ${alt}`} loading={hero ? "eager" : "lazy"} />
          </button>
        ))}
      </div>
      <dialog className="photo-dialog" ref={dialog} aria-label="Bildevisning" onClose={() => trigger.current?.focus()} onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
        <Image src={photos[current].src} alt={photos[current].alt} />
        <p aria-live="polite">{current + 1} av {photos.length} · {photos[current].alt}</p>
        <div className="photo-controls">
          <button type="button" aria-label="Forrige bilde" onClick={() => move(-1)}>←</button>
          <button type="button" onClick={() => dialog.current?.close()}>Lukk</button>
          <button type="button" aria-label="Neste bilde" onClick={() => move(1)}>→</button>
        </div>
      </dialog>
    </>
  );
}
