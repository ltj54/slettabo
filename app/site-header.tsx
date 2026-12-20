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
  { label: "Meldinger", path: "/meldinger/" },
  { label: "Arkiv", path: "/arkiv/" },
  { label: "Bilder", path: "/bilder/" },
  { label: "Kontakt styret", section: sectionIds.board },
] as const;

type SiteHeaderProps = {
  readonly home?: boolean;
  readonly archiveCurrent?: "page" | "location";
  readonly currentPath?: "/meldinger/" | "/bilder/";
};

export default function SiteHeader({ home = false, archiveCurrent, currentPath }: SiteHeaderProps) {
  const brand = <Image src={logo} alt="Slettaelva borettslag" loading="eager" />;

  return (
    <>
      <a className="skip" href={`#${sectionIds.content}`}>Hopp til innhold</a>
      <StickyHeader>
        <nav aria-label="Hovedmeny" className="shell navigation">
          {home ? (
            <a className="identity" href={`#${sectionIds.top}`}>{brand}</a>
          ) : (
            <Link className="identity" href="/">{brand}</Link>
          )}
          <ul>
            {navigation.map((item) => {
              let link;
              if ("path" in item) {
                let current: "page" | "location" | undefined;
                if (item.path === "/arkiv/") current = archiveCurrent;
                if (item.path === currentPath) current = "page";
                link = <Link href={item.path} aria-current={current}>{item.label}</Link>;
              } else if (home) {
                link = <a href={`#${item.section}`}>{item.label}</a>;
              } else {
                link = <Link href={`/#${item.section}`}>{item.label}</Link>;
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
