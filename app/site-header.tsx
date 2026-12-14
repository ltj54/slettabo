import Link from "next/link";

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
  return (
    <>
      <a className="skip" href={`#${sectionIds.content}`}>Hopp til innhold</a>
      <header className="header" id={sectionIds.top} tabIndex={-1}>
        <nav aria-label="Hovedmeny" className="shell navigation">
          {archiveCurrent ? (
            <Link className="identity" href="/">Slettabo</Link>
          ) : (
            <a className="identity" href={`#${sectionIds.top}`}>Slettabo</a>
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
        </nav>
      </header>
    </>
  );
}
