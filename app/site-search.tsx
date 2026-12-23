"use client";

import { useMemo, useRef, useState } from "react";
import { sitePath } from "./site-path";

type SearchDocument = {
  title: string;
  href: string;
  category: string;
  text: string;
  status?: "ok" | "broken" | "unknown";
  note?: string;
};

function normalize(value: string) {
  return value.toLocaleLowerCase("nb").normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export default function SiteSearch() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const firstResultRef = useRef<HTMLAnchorElement>(null);
  const loadingRef = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [documents, setDocuments] = useState<SearchDocument[] | null>(null);
  const [error, setError] = useState(false);

  function openSearch() {
    dialogRef.current?.showModal();
    setIsOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
    if (documents || loadingRef.current) return;

    loadingRef.current = true;
    fetch(sitePath("/search-index.json"))
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json() as Promise<{ documents: SearchDocument[] }>;
      })
      .then((index) => setDocuments(index.documents))
      .catch(() => setError(true))
      .finally(() => { loadingRef.current = false; });
  }

  const results = useMemo(() => {
    const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    if (!documents || terms.length === 0) return [];
    return documents
      .filter((document) => {
        const searchable = normalize(`${document.title} ${document.category} ${document.text}`);
        return terms.every((term) => searchable.includes(term));
      })
      .sort((a, b) => Number(!normalize(a.title).startsWith(terms[0])) - Number(!normalize(b.title).startsWith(terms[0])))
      .slice(0, 12);
  }, [documents, query]);

  const matchingCount = useMemo(() => {
    const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    if (!documents || terms.length === 0) return 0;
    return documents.filter((document) => {
      const searchable = normalize(`${document.title} ${document.category} ${document.text}`);
      return terms.every((term) => searchable.includes(term));
    }).length;
  }, [documents, query]);

  let resultMessage = "";
  if (error) resultMessage = "Søket kunne ikke lastes. Prøv igjen senere.";
  else if (!documents) resultMessage = "Laster søket …";
  else if (query.trim() === "") resultMessage = "Skriv et søkeord for å finne innhold.";
  else if (matchingCount === 0) resultMessage = "Ingen treff. Prøv et annet søkeord.";

  function closeSearch() {
    dialogRef.current?.close();
    setQuery("");
  }

  return (
    <>
      <button className="search-toggle" type="button" onClick={openSearch} aria-label="Søk på nettsiden">
        <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
        <span>Søk</span>
      </button>
      <dialog className="site-search-dialog" ref={dialogRef} aria-labelledby="site-search-title" onClose={() => setIsOpen(false)}>
        <div className="site-search-header">
          <h2 id="site-search-title">Søk på nettsiden</h2>
          <button className="search-close" type="button" onClick={closeSearch}>Lukk</button>
        </div>
        <form role="search" className="site-search-form" onSubmit={(event) => {
          event.preventDefault();
          firstResultRef.current?.focus();
        }}>
          <label htmlFor="site-search-input">Søk etter sider, informasjon eller dokumenter</label>
          <input id="site-search-input" ref={inputRef} type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} autoComplete="off" />
        </form>
        <div className="site-search-results" aria-live="polite" aria-busy={isOpen && !documents && !error}>
          {resultMessage ? <p>{resultMessage}</p> : (
            <>
              <p className="search-result-count">{matchingCount} treff{matchingCount > results.length ? ` · viser ${results.length}` : ""}</p>
              <ul>
                {results.map((result, index) => {
                  const external = /^https?:\/\//i.test(result.href);
                  let metadata = result.category;
                  if (result.status === "broken") metadata += ` · Virker ikke (${result.note})`;
                  const resultLabel = <><strong>{result.title}</strong><span className="search-result-meta">{metadata}</span></>;
                  let resultLink;
                  if (result.status === "broken") {
                    resultLink = <div className="search-result unavailable">{resultLabel}</div>;
                  } else {
                    resultLink = <a className="search-result" href={sitePath(result.href)} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} ref={index === 0 ? firstResultRef : undefined}>{resultLabel}</a>;
                  }
                  return (
                    <li key={`${result.href}-${index}`}>
                      {resultLink}
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
