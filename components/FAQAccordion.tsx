"use client";
import { useState, type ReactNode } from "react";

interface FAQAccordionProps {
  items: Array<{ question: string; answer: ReactNode }>;
}

// Client part of the FAQ: only the open/closed state lives here. The answers are
// rendered on the server (Markdown), so react-markdown stays out of the browser bundle.
export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set([0]));

  const handleClick = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) { next.delete(index); } else { next.add(index); }
      return next;
    });
  };

  return (
    <>
      {items.map((item, index) => {
        const id = `faq-answer-${index}`;
        const isOpen = openIndices.has(index);
        return (
          <div key={index} className="border-b border-neutral-200">
            <button
              className="flex w-full items-center py-4 text-left"
              onClick={() => handleClick(index)}
              aria-expanded={isOpen}
              aria-controls={id}
            >
              <span className="mr-4 text-brand-brown">{isOpen ? "−" : "+"}</span>
              <span className="text-lg font-medium">{item.question}</span>
            </button>
            <div
              id={id}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-in-out motion-reduce:transition-none ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 visible"
                  : "grid-rows-[0fr] opacity-0 invisible"
              }`}
            >
              <div className="overflow-hidden">{item.answer}</div>
            </div>
          </div>
        );
      })}
    </>
  );
}
