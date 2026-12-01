"use client";

import { useState } from "react";

type FaqItem = {
  answer: string;
  question: string;
};

type FaqAccordionProps = {
  items: readonly FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openItem, setOpenItem] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenItem((current) => current === index ? null : index);
  };

  return (
    <div className="faq-list" data-reveal data-delay="1">
      {items.map((item, index) => {
        const isOpen = openItem === index;
        const questionId = `faq-question-${index}`;
        const answerId = `faq-answer-${index}`;

        return (
          <article className="faq-list__item" key={item.question}>
            <h3>
              <button
                aria-controls={answerId}
                aria-expanded={isOpen}
                className="faq-question"
                id={questionId}
                onClick={() => toggleItem(index)}
                type="button"
              >
                {item.question}
              </button>
            </h3>
            <div
              aria-labelledby={questionId}
              className={`faq-answer${isOpen ? " is-open" : ""}`}
              id={answerId}
              role="region"
            >
              <div className="faq-answer__inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
