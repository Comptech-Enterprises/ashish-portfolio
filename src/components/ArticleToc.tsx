"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; label: string };

/** Sticky table of contents that highlights the section currently being read. */
export default function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const targets = items.map(({ id }) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -75% 0px" }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="article__toc" aria-labelledby="article-toc-title">
      <p id="article-toc-title" className="article__toc-title">Table of contents</p>
      <ul>
        {items.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === active ? "true" : undefined}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
