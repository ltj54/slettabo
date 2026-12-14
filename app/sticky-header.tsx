"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function StickyHeader({ children }: { readonly children: ReactNode }) {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const root = document.documentElement;
    const updateHeader = () => {
      const height = Math.ceil(header.getBoundingClientRect().height);
      const sticky = height <= window.innerHeight / 2;
      const offset = sticky ? height : 0;
      header.toggleAttribute("data-sticky", sticky);
      root.style.setProperty("--sticky-header-height", `${offset}px`);
      return offset;
    };

    const offset = updateHeader();
    const anchor = document.getElementById(window.location.hash.slice(1));
    const anchorTop = anchor?.getBoundingClientRect().top ?? -1;
    if (anchor && anchorTop >= 0 && anchorTop < offset) {
      anchor.scrollIntoView();
    }

    const observer = new ResizeObserver(updateHeader);
    observer.observe(header);
    window.addEventListener("resize", updateHeader);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeader);
      root.style.removeProperty("--sticky-header-height");
    };
  }, []);

  return <header className="header" ref={headerRef}>{children}</header>;
}
