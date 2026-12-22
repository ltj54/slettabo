"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { readonly email: string }) {
  const [status, setStatus] = useState("");

  async function copyAddress() {
    setStatus("");
    try {
      await navigator.clipboard.writeText(email);
      setStatus("E-postadressen er kopiert.");
    } catch {
      setStatus("Kunne ikke kopiere automatisk. Marker og kopier adressen manuelt.");
    }
  }

  return (
    <p className="board-email">
      <a className="archive-entry-link" href={`mailto:${email}`}>{email}</a>
      <button type="button" className="copy-email-button" aria-label="Kopier e-postadressen" title="Kopier e-postadressen" onClick={copyAddress}>
        <span className="copy-email-icon" aria-hidden="true" />
      </button>
      <output className="copy-email-status">{status}</output>
    </p>
  );
}
