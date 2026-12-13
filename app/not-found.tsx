import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fant ikke siden – Slettabo",
};

export default function NotFound() {
  return (
    <main className="shell not-found">
      <h1>Fant ikke siden</h1>
      <p className="intro-summary">Sjekk nettadressen, eller gå til forsiden for å finne beboerinformasjonen.</p>
      <Link className="intro-link" href="/">Gå til forsiden</Link>
    </main>
  );
}
