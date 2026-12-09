"use client";

import { useId, useState } from "react";
import { FAQS } from "@/lib/content";
import Reveal from "./Reveal";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <section className="faq section" id="faq">
      <div className="wrap faq__grid">
        <div className="faq__intro">
          <Reveal><p className="eyebrow">FAQ</p></Reveal>
          <Reveal delay={100}><h2 className="h2">Questions, <em>answered.</em></h2></Reveal>
          <Reveal delay={150}>
            <p className="lead">
              Clear answers to what international buyers and investors ask most before committing to Dubai property.
            </p>
          </Reveal>
        </div>

        <ul className="faq__list">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            const buttonId = `${baseId}-question-${i}`;
            const panelId = `${baseId}-answer-${i}`;

            return (
              <Reveal key={item.question} as="li" delay={i * 60} className={`faq__item${isOpen ? " is-open" : ""}`}>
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
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
