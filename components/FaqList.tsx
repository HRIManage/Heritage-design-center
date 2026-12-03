"use client";

import { useState } from "react";
import { faqs } from "@/src/faqs";

export default function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      {faqs.map(({ q, a }, i) => (
        <div key={q} className={`faq-item${open === i ? " open" : ""}`}>
          <button
            className="faq-q"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            aria-controls={`faq-a-${i}`}
            id={`faq-q-${i}`}
          >
            <span className="faq-q-text">{q}</span>
            <span className="faq-icon" aria-hidden="true">+</span>
          </button>
          <div className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
            <div className="faq-a-inner">{a}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
