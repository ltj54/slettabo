import Image from "next/image";
import Link from "next/link";
import logo from "./logo-slettaelva-staaende.jpeg";
import { sectionIds } from "./site-header";

export default function SiteFooter({ back }: { readonly back?: "home" | "archive" }) {
  return (
    <footer className="shell footer">
      <Image className="footer-logo" src={logo} alt="" />
      <div>
        <Link href="/om-borettslaget/">Om Slettaelva borettslag</Link>
        <p>Org.nr. 944 528 393</p>
        <p>c/o Geir Fenes<br />Tirilbakken 3, 9102 Kvaløysletta</p>
      </div>
      <div className="footer-links">
        {back === "home" && <Link href="/">Til forsiden</Link>}
        {back === "archive" && <Link href="/arkiv/">Tilbake til arkivet</Link>}
        <a href={`#${sectionIds.top}`}>Til toppen</a>
      </div>
    </footer>
  );
}
