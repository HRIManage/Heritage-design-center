"use client";

import { useState } from "react";
import { faqs, FAQ_GROUPS } from "@/src/faqs";

// FAQ accordion, grouped by topic. Every answer stays in the page so search
// engines can read it; only its height is collapsed.
export default function FaqList() {
  const [open, setOpen] = useState<string | null>(faqs[0]?.q ?? null);
  return (
    <div className="faq-groups">
      {FAQ_GROUPS.map((group) => (
        <div key={group} className="faq-group">
          <h3 className="faq-group-title">{group}</h3>
          {faqs.filter((f) => f.group === group).map(({ q, a }) => {
            const id = q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
            const isOpen = open === q;
            return (
              <div key={q} className={`faq-item${isOpen ? " open" : ""}`}>
                <button
                  className="faq-q"
                  onClick={() => setOpen(isOpen ? null : q)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${id}`}
                  id={`faq-q-${id}`}
                >
                  <span className="faq-q-text">{q}</span>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </button>
                <div className="faq-a" id={`faq-a-${id}`} role="region" aria-labelledby={`faq-q-${id}`}>
                  <div className="faq-a-inner">{a}</div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
