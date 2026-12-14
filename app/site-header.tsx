import Image from "next/image";
import Link from "next/link";
import logo from "./logo-slettaelva-liggende.jpeg";
import SiteSearch from "./site-search";
import StickyHeader from "./sticky-header";

export const sectionIds = {
  top: "topp",
  content: "innhold",
  practicalInfo: "praktisk",
  notices: "meldinger",
  archive: "arkiv",
  photos: "bilder",
  board: "styret",
  about: "om-borettslaget",
} as const;

const navigation = [
  { label: "Praktisk info", section: sectionIds.practicalInfo },
  { label: "Meldinger", section: sectionIds.notices },
  { label: "Arkiv", path: "/arkiv/" },
  { label: "Bilder", section: sectionIds.photos },
  { label: "Styret", section: sectionIds.board },
] as const;

export default function SiteHeader({ archiveCurrent }: { readonly archiveCurrent?: "page" | "location" }) {
  const brand = <Image src={logo} alt="Slettaelva borettslag" loading="eager" />;

  return (
    <>
      <a className="skip" href={`#${sectionIds.content}`}>Hopp til innhold</a>
      <StickyHeader>
        <nav aria-label="Hovedmeny" className="shell navigation">
          {archiveCurrent ? (
            <Link className="identity" href="/">{brand}</Link>
          ) : (
            <a className="identity" href={`#${sectionIds.top}`}>{brand}</a>
          )}
          <ul>
            {navigation.map((item) => {
              let link;
              if ("path" in item) {
                link = <Link href={item.path} aria-current={archiveCurrent}>{item.label}</Link>;
              } else if (archiveCurrent) {
                link = <Link href={`/#${item.section}`}>{item.label}</Link>;
              } else {
                link = <a href={`#${item.section}`}>{item.label}</a>;
              }

              return <li key={item.label}>{link}</li>;
            })}
          </ul>
          <SiteSearch />
        </nav>
      </StickyHeader>
    </>
  );
}
