"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import winterPhoto from "./nordlys-vinter.webp";
import auroraHouse from "./nordlys-over-bolig.webp";
import rowHouse from "./rekkehus.webp";
import auroraNeighborhood from "./nordlys-boligfelt.webp";
import houseWithLights from "./bolig-med-lys.webp";
import visitPhoto from "./hus-med-besok.webp";
import moonOverTromso from "./tromso-mane.png";
import redRowHouses from "./rekkehus-rodt.jpg";
import oldAuroraNeighborhood from "./old-photos/01-nordlys-boligfelt.jpg";
import oldAuroraHouse from "./old-photos/02-nordlys-hus.jpg";
import oldAurora from "./old-photos/03-nordlys-over-slettaelva.jpg";
import oldMountainFog from "./old-photos/04-tinden-i-take.jpg";
import oldWhaleOne from "./old-photos/05-spekkhogger.jpg";
import oldWhaleTwo from "./old-photos/06-spekkhogger-i-havet.jpg";
import oldWhaleThree from "./old-photos/07-hval-i-havet.jpg";
import oldBridge from "./old-photos/08-broa-i-junisol.jpg";
import oldMountain from "./old-photos/09-tromsdalstinden.jpg";
import oldSunlight from "./old-photos/10-lys-over-grindoya.jpg";
import oldMountainMoon from "./old-photos/11-tromsdalstinden-med-mane.jpg";
import oldLightning from "./old-photos/12-lynnedslag.jpg";
import oldAerial from "./old-photos/13-flyfoto-boligfeltet.jpg";
import oldFebruaryMoon from "./old-photos/14-februarmane.jpg";
import oldSouthernSky from "./old-photos/15-sorhimmelen.jpg";
import oldGreenHouse from "./old-photos/16-gront-hus.jpg";
import oldHousesInSun from "./old-photos/17-boliger-i-vintersol.jpg";
import oldRowHousesInSnow from "./old-photos/18-rekkehus-i-vinterlandskap.jpg";
import oldNewYearsEve from "./old-photos/19-nyttarsaften.jpg";
import oldMoose from "./old-photos/20-elg-pa-besok.jpg";
import oldYellowRowHouse from "./old-photos/21-gult-rekkehus.jpg";

const photos = [
  { src: winterPhoto, alt: "Nordlys over snødekte boliger på Slettaelva" },
  { src: auroraHouse, alt: "Nordlys over et opplyst hus på Slettaelva" },
  { src: rowHouse, alt: "Gult rekkehus med balkong på Slettaelva" },
  { src: auroraNeighborhood, alt: "Grønt nordlys over boligfeltet" },
  { src: houseWithLights, alt: "Blå bolig med lysslynge langs taket" },
  { src: visitPhoto, alt: "Besøkende med hunder ved et blått hus i borettslaget" },
  { src: moonOverTromso, alt: "Måne over Tromsø sett fra Slettaelva" },
  { src: redRowHouses, alt: "Røde rekkehus i borettslaget" },
  { src: oldAuroraNeighborhood, alt: "Nordlys over boligfeltet" },
  { src: oldAuroraHouse, alt: "Nordlys over et hus i boligområdet" },
  { src: oldAurora, alt: "Nordlys over Slettaelva" },
  { src: oldMountainFog, alt: "Tinden i tåke" },
  { src: oldWhaleOne, alt: "Spekkhogger i havet" },
  { src: oldWhaleTwo, alt: "Spekkhogger i havet" },
  { src: oldWhaleThree, alt: "Hval i havet" },
  { src: oldBridge, alt: "Brua i junisol" },
  { src: oldMountain, alt: "Tromsdalstinden" },
  { src: oldSunlight, alt: "Lys over Grindøya" },
  { src: oldMountainMoon, alt: "Tromsdalstinden med måne" },
  { src: oldLightning, alt: "Lynnedslag over Tromsøområdet" },
  { src: oldAerial, alt: "Flyfoto av boligfeltet" },
  { src: oldFebruaryMoon, alt: "Februarmåne over Tromsø" },
  { src: oldSouthernSky, alt: "Sørhimmelen over Sandnessundet" },
  { src: oldGreenHouse, alt: "Grønt hus i borettslaget" },
  { src: oldHousesInSun, alt: "Boliger i vintersol" },
  { src: oldRowHousesInSnow, alt: "Rekkehus i vinterlandskap" },
  { src: oldNewYearsEve, alt: "Nyttårsaften i boligfeltet" },
  { src: oldMoose, alt: "Elg på besøk i borettslaget" },
  { src: oldYellowRowHouse, alt: "Gult rekkehus i borettslaget" },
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
          <Image src={photos[0].src} alt="" fill preload sizes="100vw" />
        </div>
      ) : (
      <div className="photo-gallery">
        {photos.slice(1).map(({ src, alt }, index) => (
          <button className="photo-trigger" key={src.src} type="button" onClick={(event) => {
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
