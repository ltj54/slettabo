"use client";

import { useEffect, useRef } from "react";

export default function PdfPreview({ base64 }: { readonly base64: string }) {
  const pdfUrl = useRef<string | null>(null);

  useEffect(() => {
    const bytes = Uint8Array.from(atob(base64), (character) => character.codePointAt(0) ?? 0);
    const objectUrl = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    pdfUrl.current = objectUrl;
    return () => {
      pdfUrl.current = null;
      URL.revokeObjectURL(objectUrl);
    };
  }, [base64]);

  return (
    <button type="button" className="archive-entry-link archive-preview-button" onClick={() => {
      if (pdfUrl.current) window.open(pdfUrl.current, "_blank", "noopener,noreferrer");
    }}>
      Åpne Beboerinfo nr. 104 (PDF, ny fane)
    </button>
  );
}
