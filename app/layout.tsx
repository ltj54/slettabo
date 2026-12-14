import type { Metadata } from "next";
import type { ReactNode } from "react";
import { sectionIds } from "./site-header";
import "./styles.css";

export const metadata: Metadata = {
  title: "Slettabo – forhåndsvisning",
  description: "Praktisk beboerinfo, styremeldinger og nyhetsbrev for Slettaelva borettslag.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return <html lang="nb"><body id={sectionIds.top} tabIndex={-1}>{children}</body></html>;
}
