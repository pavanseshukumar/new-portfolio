"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { stack } from "@/lib/content";
import { Reveal, Stagger, Item } from "./Reveal";

const ease = [0.16, 1, 0.3, 1];

export default function Stack() {
  const [open, setOpen] = useState(0);
  return (
    <section className="stack" id="stack" aria-labelledby="stack-h">
      <div className="stack-col">
        <Reveal as="h2" id="stack-h" className="stack-word" y={60}>
          Stack
        </Reveal>
        <Stagger className="bars" gap={0.06}>
          {stack.map((g, i) => {
            const isOpen = open === i;
            return (
              <Item key={g.name} className={`bar ${isOpen ? "open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`bar-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{g.name}</span>
                    <motion.span className="plus" aria-hidden animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.4, ease }}>
                      +
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`bar-${i}`}
                      className="bar-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                    >
                      <ul>
                        {g.items.map(([a, b]) => (
                          <li key={a}>
                            <span>{a}</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Item>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
