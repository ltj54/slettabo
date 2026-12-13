import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles.css";

export const metadata: Metadata = {
  title: "Slettabo – forhåndsvisning",
  description: "Praktisk beboerinfo, styremeldinger og nyhetsbrev for Slettaelva borettslag.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="nb"><body>{children}</body></html>;
}
