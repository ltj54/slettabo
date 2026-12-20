"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import rowHouse from "./album-photos/gult-rekkehus-med-balkong.webp";
import rodeBoligerFraHagen from "./album-photos/rode-boliger-fra-hagen.webp";
import rodeBoligerISommersol from "./album-photos/rode-boliger-i-sommersol.webp";
import boliggateOmVinteren from "./album-photos/boliggate-om-vinteren.webp";
import gultHusISno from "./album-photos/gult-hus-i-sno.webp";
import rodeHusLangsVintervei from "./album-photos/rode-hus-langs-vintervei.webp";
import fyrverkeriOverTakene from "./album-photos/fyrverkeri-over-takene.webp";
import fyrverkeriPaHimmelen from "./album-photos/fyrverkeri-pa-himmelen.webp";
import blaBoligMedVinterutsikt from "./album-photos/bla-bolig-med-vinterutsikt.webp";
import fjellIMorgenlys from "./album-photos/fjell-i-morgenlys.webp";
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

const photos = [
  { src: nordlysOverBoligrekken, alt: "Nordlys over en rekke opplyste boliger" },
  { src: rowHouse, alt: "Gult rekkehus med balkong på Slettaelva" },
  { src: rodeBoligerFraHagen, alt: "Røde boliger sett fra hagen" },
  { src: rodeBoligerISommersol, alt: "Røde boliger over en grønn skråning" },
  { src: boliggateOmVinteren, alt: "Boliggate med snø langs veien og gule hus i bakgrunnen" },
  { src: gultHusISno, alt: "Gult hus bak en snøhaug" },
  { src: rodeHusLangsVintervei, alt: "Røde hus langs en vintervei" },
  { src: fyrverkeriOverTakene, alt: "Fyrverkeri over hustak med julelys" },
  { src: fyrverkeriPaHimmelen, alt: "Fyrverkeri lyser opp himmelen over hustakene" },
  { src: blaBoligMedVinterutsikt, alt: "Blå bolig med utsikt over snødekt landskap" },
  { src: fjellIMorgenlys, alt: "Fjelltopp i gyllent lys over et tåkebelte" },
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
