"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { projects } from "@/lib/content";
import { panes } from "./fragments/Panes";
import { Reveal } from "./Reveal";

const ease = [0.16, 1, 0.3, 1];

function Project({ p, index, onOpen }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // the project is a poster torn down the middle: each half of the page, title included, slides the
  // opposite way and the name closes exactly while the project is centred
  const paneL = useTransform(scrollYProgress, [0, 0.42, 0.58, 1], ["26svh", "0svh", "0svh", "-26svh"]);
  const paneR = useTransform(scrollYProgress, [0, 0.42, 0.58, 1], ["-26svh", "0svh", "0svh", "26svh"]);
  const titleL = paneL;
  const titleR = paneR;
  const metaO = useTransform(scrollYProgress, [0.38, 0.43, 0.57, 0.62], [0, 1, 1, 0]);
  // the meta line only takes the pointer while it is shown
  const metaPE = useTransform(metaO, (v) => (v > 0.9 ? "auto" : "none"));
  const [Left, Right] = panes[p.id];
  const title = p.title.filter(Boolean).join(" ");
  const tone = index % 2 ? "t-white" : "t-orange";

  return (
    <article className="proj" id={`work-${p.id}`} ref={ref} aria-labelledby={`t-${p.id}`}>
      <div className="stage">
        <motion.div className="pane pane-l" style={still ? undefined : { y: paneL }}>
          <div className="pane-frag top">
            <Left />
          </div>
        </motion.div>
        <motion.div className="pane pane-r" style={still ? undefined : { y: paneR }}>
          <div className="pane-frag bottom">
            <Right />
          </div>
        </motion.div>

        <div className={`seam ${tone}`}>
          <h3 className="seam-title" id={`t-${p.id}`}>
            <motion.span className="half half-l" style={still ? undefined : { y: titleL }}>
              {title}
            </motion.span>
            <motion.span className="half half-r" aria-hidden style={still ? undefined : { y: titleR }}>
              {title}
            </motion.span>
          </h3>
          <motion.div className="seam-meta" style={still ? undefined : { opacity: metaO, pointerEvents: metaPE }}>
            <p className="seam-kind">{p.kind}</p>
            <p className="seam-stack">{p.stack}</p>
            <button type="button" className="text-link on-dark" onClick={() => onOpen(p)}>
              How it was built <span aria-hidden>→</span>
            </button>
          </motion.div>
        </div>
      </div>
    </article>
  );
}

function Drawer({ p, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!p) return;
    closeRef.current?.focus();
    const key = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    document.documentElement.classList.add("locked");
    return () => {
      window.removeEventListener("keydown", key);
      document.documentElement.classList.remove("locked");
    };
  }, [p, onClose]);

  return (
    <AnimatePresence>
      {p && (
        <motion.div className="drawer-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="drawer-scrim" aria-label="Close" onClick={onClose} tabIndex={-1} />
          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-h"
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease }}
          >
            <button ref={closeRef} className="drawer-close" onClick={onClose}>
              Close
            </button>
            <h3 id="drawer-h">{p.title.filter(Boolean).join(" ")}</h3>
            <p className="drawer-kind">{p.kind}</p>
            <p className="drawer-result">{p.result}</p>
            <ul>
              {p.points.map((pt, i) => (
                <motion.li
                  key={pt}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.25 + i * 0.07 }}
                >
                  {pt}
                </motion.li>
              ))}
            </ul>
            <p className="drawer-stack">{p.stack}</p>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Work() {
  const [open, setOpen] = useState(null);
  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <div className="wrap work-open">
        <Reveal as="h2" id="work-h" className="work-h">
          Six shipped products
        </Reveal>
        <Reveal as="p" className="work-sub" delay={0.1}>
          From proctored AI exams to a sync engine moving 50,000 events a day. Open any one to see how it was
          built.
        </Reveal>
      </div>
      {projects.map((p, i) => (
        <Project key={p.id} p={p} index={i} onOpen={setOpen} />
      ))}
      <Drawer p={open} onClose={() => setOpen(null)} />
    </section>
  );
}
