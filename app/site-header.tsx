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

export default function SiteHeader({ onArchivePage = false }: { onArchivePage?: boolean }) {
  return (
    <>
      <a className="skip" href={`#${sectionIds.content}`}>Hopp til innhold</a>
      <header className="header" id={sectionIds.top} tabIndex={-1}>
        <nav aria-label="Hovedmeny" className="shell navigation">
          {onArchivePage ? (
            <Link className="identity" href="/">Slettabo</Link>
          ) : (
            <a className="identity" href={`#${sectionIds.top}`}>Slettabo</a>
          )}
          <ul>
            {navigation.map((item) => (
              <li key={item.label}>
                {"path" in item ? (
                  <Link href={item.path} aria-current={onArchivePage ? "page" : undefined}>{item.label}</Link>
                ) : onArchivePage ? (
                  <Link href={`/#${item.section}`}>{item.label}</Link>
                ) : (
                  <a href={`#${item.section}`}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
