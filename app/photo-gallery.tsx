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
import rodeBoligerFraHagen from "./album-photos/rode-boliger-fra-hagen.webp";
import rodeBoligerISommersol from "./album-photos/rode-boliger-i-sommersol.webp";
import boliggateOmVinteren from "./album-photos/boliggate-om-vinteren.webp";
import gultHusISno from "./album-photos/gult-hus-i-sno.webp";
import rodeHusLangsVintervei from "./album-photos/rode-hus-langs-vintervei.webp";
import fyrverkeriOverTakene from "./album-photos/fyrverkeri-over-takene.webp";
import fyrverkeriPaHimmelen from "./album-photos/fyrverkeri-pa-himmelen.webp";
import blaBoligMedVinterutsikt from "./album-photos/bla-bolig-med-vinterutsikt.webp";
import fjellIMorgenlys from "./album-photos/fjell-i-morgenlys.webp";
import boligfeltetISommersol from "./album-photos/boligfeltet-i-sommersol.webp";
import nordlysOverBoligrekken from "./album-photos/nordlys-over-boligrekken.webp";
import nordlysBakOpplystHus from "./album-photos/nordlys-bak-opplyst-hus.webp";
import nordlysOverRodtHus from "./album-photos/nordlys-over-rodt-hus.webp";
import guleBoligerISkummringen from "./album-photos/gule-boliger-i-skummringen.webp";
import veiMotFjellene from "./album-photos/vei-mot-fjellene.webp";
import blaBoligMedHavutsikt from "./album-photos/bla-bolig-med-havutsikt.webp";
import stiIGrontomradet from "./album-photos/sti-i-grontomradet.webp";
import veikryssIBoligfeltet from "./album-photos/veikryss-i-boligfeltet.webp";
import boligerBakTraerne from "./album-photos/boliger-bak-traerne.webp";
import rodtHusMedHvitBalkong from "./album-photos/rodt-hus-med-hvit-balkong.webp";
import gronneBoliger from "./album-photos/gronne-boliger.webp";
import reinVedBoligveien from "./album-photos/rein-ved-boligveien.webp";
import snomannVedGuleHus from "./album-photos/snomann-ved-gule-hus.webp";
import opplystBlaBoligISno from "./album-photos/opplyst-bla-bolig-i-sno.webp";
import vinterkveldMedGatelys from "./album-photos/vinterkveld-med-gatelys.webp";
import maneskinnOgJulelys from "./album-photos/maneskinn-og-julelys.webp";
import nordlysOverBlaBolig from "./album-photos/nordlys-over-bla-bolig.webp";
import vedDenBlaBoden from "./album-photos/ved-den-bla-boden.webp";
import samlingPaLekeplassen from "./album-photos/samling-pa-lekeplassen.webp";
import veienForbiDetGronneHuset from "./album-photos/veien-forbi-det-gronne-huset.webp";
import huskerPaLekeplassen from "./album-photos/husker-pa-lekeplassen.webp";

const photos = [
  { src: winterPhoto, alt: "Nordlys over snødekte boliger på Slettaelva" },
  { src: auroraHouse, alt: "Nordlys over et opplyst hus på Slettaelva" },
  { src: rowHouse, alt: "Gult rekkehus med balkong på Slettaelva" },
  { src: auroraNeighborhood, alt: "Grønt nordlys over boligfeltet" },
  { src: houseWithLights, alt: "Blå bolig med lysslynge langs taket" },
  { src: visitPhoto, alt: "Besøkende med hunder ved et blått hus i borettslaget" },
  { src: moonOverTromso, alt: "Måne over Tromsø sett fra Slettaelva" },
  { src: redRowHouses, alt: "Røde rekkehus i borettslaget" },
  { src: rodeBoligerFraHagen, alt: "Røde boliger sett fra hagen" },
  { src: rodeBoligerISommersol, alt: "Røde boliger over en grønn skråning" },
  { src: boliggateOmVinteren, alt: "Boliggate med snø langs veien og gule hus i bakgrunnen" },
  { src: gultHusISno, alt: "Gult hus bak en snøhaug" },
  { src: rodeHusLangsVintervei, alt: "Røde hus langs en vintervei" },
  { src: fyrverkeriOverTakene, alt: "Fyrverkeri over hustak med julelys" },
  { src: fyrverkeriPaHimmelen, alt: "Fyrverkeri lyser opp himmelen over hustakene" },
  { src: blaBoligMedVinterutsikt, alt: "Blå bolig med utsikt over snødekt landskap" },
  { src: fjellIMorgenlys, alt: "Fjelltopp i gyllent lys over et tåkebelte" },
  { src: boligfeltetISommersol, alt: "Utsikt over boligfeltet med blå himmel" },
  { src: nordlysOverBoligrekken, alt: "Nordlys over en rekke opplyste boliger" },
  { src: nordlysBakOpplystHus, alt: "Grønt nordlys bak et opplyst hus og bare greiner" },
  { src: nordlysOverRodtHus, alt: "Grønt nordlys over et rødt hus i snøen" },
  { src: guleBoligerISkummringen, alt: "Gule boliger med garasjer i skumringen" },
  { src: veiMotFjellene, alt: "Boligvei med utsikt mot fjellene" },
  { src: blaBoligMedHavutsikt, alt: "Blå bolig med hvit benk og utsikt mot sundet" },
  { src: stiIGrontomradet, alt: "Smal sti gjennom grøntområdet ved boligfeltet" },
  { src: veikryssIBoligfeltet, alt: "Veikryss med blå og røde boliger" },
  { src: boligerBakTraerne, alt: "Røde og blå boliger mellom trærne" },
  { src: rodtHusMedHvitBalkong, alt: "Rødt hus med hvit balkong ved veien" },
  { src: gronneBoliger, alt: "Grønne boliger med hvite karmer" },
  { src: reinVedBoligveien, alt: "Rein med stort gevir ved en boligvei" },
  { src: snomannVedGuleHus, alt: "Snømann foran gule boliger" },
  { src: opplystBlaBoligISno, alt: "Blå bolig med opplyste vinduer i snøen" },
  { src: vinterkveldMedGatelys, alt: "Vinterkveld med et tre, snøfonner og opplyste boliger" },
  { src: maneskinnOgJulelys, alt: "Månen over boliger med julelys" },
  { src: nordlysOverBlaBolig, alt: "En grønn nordlysstripe over en blå bolig" },
  { src: vedDenBlaBoden, alt: "To personer ved en blå bod" },
  { src: samlingPaLekeplassen, alt: "Folk samlet ved lekeplassen i boligfeltet" },
  { src: veienForbiDetGronneHuset, alt: "En person på veien ved en grønn bolig" },
  { src: huskerPaLekeplassen, alt: "Huskestativ på lekeplassen med personer i bakgrunnen" },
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

type PhotoGalleryProps = {
  readonly hero?: boolean;
  readonly preview?: boolean;
};

export default function PhotoGallery({ hero = false, preview = false }: PhotoGalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState(0);
  const galleryPhotos = preview ? photos.slice(1, 4) : photos;

  if (hero) {
    return (
      <div className="intro-photo" aria-hidden="true">
        <Image src={photos[0].src} alt="" fill preload sizes="100vw" />
      </div>
    );
  }

  function move(offset: number) {
    setCurrent((index) => (index + offset + galleryPhotos.length) % galleryPhotos.length);
  }

  return (
    <>
      <div className={preview ? "photo-gallery photo-gallery-preview" : "photo-gallery"}>
        {galleryPhotos.map(({ src, alt }, index) => (
          <button className="photo-trigger" key={src.src} type="button" onClick={(event) => {
            trigger.current = event.currentTarget;
            setCurrent(index);
            dialog.current?.showModal();
          }}>
            <Image src={src} alt={`Vis i stort format: ${alt}`} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog className="photo-dialog" ref={dialog} aria-label="Bildevisning" onClose={() => trigger.current?.focus()} onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
        <div className="photo-stage">
          <Image src={galleryPhotos[current].src} alt={galleryPhotos[current].alt} sizes="94vw" />
          <button className="photo-arrow photo-arrow-previous" type="button" aria-label="Forrige bilde" onClick={() => move(-1)}>←</button>
          <button className="photo-arrow photo-arrow-next" type="button" aria-label="Neste bilde" onClick={() => move(1)}>→</button>
          <div className="photo-caption">
            <p aria-live="polite"><span>{current + 1} av {galleryPhotos.length}</span>{" "}{galleryPhotos[current].alt}</p>
            <button className="photo-close" type="button" onClick={() => dialog.current?.close()}>Lukk</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
