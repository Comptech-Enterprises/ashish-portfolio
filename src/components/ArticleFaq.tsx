"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/lib/content";

/** Accordion for a single article's FAQ. Reuses the portfolio FAQ styles (.faq__*). */
export default function ArticleFaq({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <ul className="faq__list">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const buttonId = `${baseId}-question-${i}`;
        const panelId = `${baseId}-answer-${i}`;

        return (
          <li key={item.question} className={`faq__item${isOpen ? " is-open" : ""}`}>
            <h3>
              <button
                type="button"
                id={buttonId}
                className="faq__question"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <span>{item.question}</span>
                <span className="faq__icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="faq__panel" inert={!isOpen}>
              <div className="faq__answer">
                <p>{item.answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
