"use client";

import { useId, useState } from "react";
import Reveal from "./Reveal";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQS: FaqItem[] = [
  {
    question: "Who is Ashish Lalwani, Dubai real estate advisor?",
    answer:
      "Ashish Lalwani is General Manager of VIBGYOR Real Estate LLC, advising families, NRIs, HNIs and international investors on residential, commercial and investment property across six Dubai communities. A Dubai real estate advisor with 23+ years of experience, he arrived in 2003.",
  },
  {
    question: "How do I book a private property consultation with Ashish Lalwani?",
    answer:
      "A private consultation with Ashish Lalwani is requested by email to ashish@vibgyorrealestate.com or WhatsApp to +971 50 436 1285. Clients share five details: budget, purchase goal, preferred Dubai communities, off-plan or ready preference and country of residence.",
  },
  {
    question: "What rental yield and ROI can Dubai property investors expect in 2026?",
    answer:
      "Dubai apartments typically yield 5% to 8% gross annually. Ashish Lalwani’s late-2026 estimates: JVC 8.2%, Business Bay 7.1%, Dubai Hills 6.9%, Dubai Marina 6.8%, Downtown 5.6%, Palm Jumeirah 5.3%. Service charges and vacancy often cut net yield by 1.5 to 2.5 points.",
  },
  {
    question: "What is VIBGYOR Real Estate in Dubai?",
    answer:
      "VIBGYOR Real Estate LLC is a Dubai brokerage (RERA ORN 1881) formed in 2010 as Jain Homes Real Estate and rebranded in February 2017. It offers residential and commercial sales, leasing and investment advisory from offices in Motor City, Barsha Heights and Arjan.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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
