"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { shots, SHOT_VH } from "@/lib/shots";
import { camState } from "@/lib/camState";
import { figures, person, projects, stack } from "@/lib/content";
import AskChat from "./AskChat";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const ease = [0.16, 1, 0.3, 1];

// ---------- the viewfinder laid over the whole page ----------
function Viewfinder({ onJump }) {
  const shotRef = useRef(null);
  const tcRef = useRef(null);
  const lensRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf;
    let last = -1;
    const tick = () => {
      const p = camState.progress;
      const i = Math.round(p);
      if (i !== last) {
        last = i;
        setActive(i);
      }
      // timecode runs with the scroll: 24 frames a second, one shot is about five seconds of film
      const frames = Math.round(p * 120);
      const ss = Math.floor(frames / 24);
      const ff = frames % 24;
      if (tcRef.current)
        tcRef.current.textContent = `00:00:${String(ss).padStart(2, "0")}:${String(ff).padStart(2, "0")}`;
      // focal length on a full-frame sensor for the current vertical field of view
      const mm = 12 / Math.tan(((camState.fov || 42) * Math.PI) / 360);
      if (lensRef.current) lensRef.current.textContent = `${Math.round(mm)} mm`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const shot = shots[active];
  return (
    <div className="vf" aria-hidden="false">
      <span className="vf-corner tl" aria-hidden />
      <span className="vf-corner tr" aria-hidden />
      <span className="vf-corner bl" aria-hidden />
      <span className="vf-corner br" aria-hidden />
      <div className="vf-top">
        <span className="rec">
          <i aria-hidden /> REC
        </span>
        <span className="vf-shot" ref={shotRef}>
          <AnimatePresence mode="wait">
            <motion.span
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
            >
              Shot {active + 1} · {shot.name}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="vf-tc" ref={tcRef}>
          00:00:00:00
        </span>
      </div>
      <div className="vf-bottom">
        <span className="vf-lens">
          <span ref={lensRef}>57 mm</span> · f/2.0 · ISO 800
        </span>
        <nav className="vf-strip" aria-label="Shots">
          {shots.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={i === active ? "on" : ""}
              onClick={() => onJump(i)}
              aria-label={`Go to shot ${i + 1}: ${s.name}`}
            />
          ))}
        </nav>
      </div>
    </div>
  );
}

// ---------- one shot of the page: a tall stretch of scroll with its words held on screen ----------
function Shot({ id, align = "left", children, wide }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // words arrive as the camera settles and leave as it moves on
  const opacity = useTransform(scrollYProgress, [0.33, 0.42, 0.63, 0.72], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0.33, 0.42, 0.63, 0.72], [40, 0, 0, -40]);
  return (
    <section id={id} ref={ref} className={`shot shot-${align}`} style={{ height: `${SHOT_VH}vh` }}>
      <div className="shot-hold">
        <motion.div className={`card ${wide ? "card-wide" : ""}`} style={{ opacity, y }}>
          {children}
        </motion.div>
      </div>
    </section>
  );
}

function Drawer({ p, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!p) return;
    closeRef.current?.focus();
    const key = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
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
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.6, ease }}
          >
            <button ref={closeRef} className="drawer-close" onClick={onClose}>
              Close
            </button>
            <p className="kicker">{p.kind}</p>
            <h3 id="drawer-h">{p.title.filter(Boolean).join(" ")}</h3>
            <p className="drawer-result">{p.result}</p>
            <ul>
              {p.points.map((pt, i) => (
                <motion.li
                  key={pt}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease, delay: 0.2 + i * 0.06 }}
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

export default function Studio() {
  const [open, setOpen] = useState(null);
  const [copied, setCopied] = useState(false);

  const jump = useCallback((i) => {
    const y = (i * window.innerHeight * SHOT_VH) / 100 + window.innerHeight * 0.05;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.8 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const r = document.createRange();
      const el = document.querySelector(".email");
      if (el) {
        r.selectNodeContents(el);
        getSelection().removeAllRanges();
        getSelection().addRange(r);
      }
    }
  };

  return (
    <>
      <Scene />
      <Viewfinder onJump={jump} />

      <header className="bar">
        <a href="#top" className="mark" onClick={(e) => (e.preventDefault(), jump(0))}>
          Pavan Seshu Kumar
        </a>
        <nav aria-label="Main">
          <button type="button" onClick={() => jump(2)}>Work</button>
          <button type="button" onClick={() => jump(9)}>Stack</button>
          <button type="button" className="bar-cta" onClick={() => jump(10)}>Contact</button>
        </nav>
      </header>

      <main>
        <Shot id="top" align="hero">
          <h1>Full-stack &amp; AI web developer</h1>
          <p>
            Seven years of React, Next.js and Node.js. Six shipped products. Scroll, and the camera walks you
            through them.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn" onClick={() => jump(1)}>
              Roll camera
            </button>
            <a className="link" href={person.resume} download>
              Résumé (PDF)
            </a>
          </div>
        </Shot>

        <Shot id="about">
          <h2>Seven years, end to end</h2>
          <p>
            Software Development Engineer II at Aspire Infolabs since August 2018. I build the React or Next.js
            front, the Node.js or FastAPI service behind it, and lately the AI layer in between: chatbot
            interfaces, AI-generated content and agent workflows.
          </p>
          <dl className="facts">
            <div><dt>Based in</dt><dd>India</dd></div>
            <div><dt>Studied</dt><dd>B.Tech Computer Engineering, IIIT DM Kancheepuram</dd></div>
            <div><dt>Works with</dt><dd>Product managers and UX leads, in Agile teams</dd></div>
          </dl>
        </Shot>

        {projects.map((p, i) => (
          <Shot key={p.id} id={`work-${p.id}`} align={i % 2 ? "right" : "left"}>
            <p className="kicker">{p.kind}</p>
            <h2>{p.title.filter(Boolean).join(" ")}</h2>
            <p>{p.result}</p>
            <p className="stack-line">{p.stack}</p>
            <button type="button" className="link" onClick={() => setOpen(p)}>
              How it was built <span aria-hidden>→</span>
            </button>
          </Shot>
        ))}

        <Shot id="figures" align="right">
          <h2>What the work moved</h2>
          <dl className="figs">
            {figures.map((f) => (
              <div key={f.text}>
                <dt>
                  {f.prefix}
                  {f.value.toLocaleString("en-US")}
                  {f.suffix}
                </dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </Shot>

        <Shot id="stack" wide>
          <h2>The kit</h2>
          <div className="kit">
            {stack.map((g) => (
              <div key={g.name}>
                <h3>{g.name}</h3>
                <p>{g.items.map(([a]) => a).join(", ")}</p>
              </div>
            ))}
          </div>
        </Shot>

        <Shot id="contact" wide>
          <div className="contact-grid">
            <div>
              <h2>That&apos;s a wrap. Let&apos;s talk.</h2>
              <p>Hiring for React, Next.js or an AI interface? Write to me.</p>
              <p className="email">{person.email}</p>
              <div className="hero-actions">
                <button type="button" className="btn" onClick={copy}>
                  {copied ? "Copied" : "Copy email"}
                </button>
                <a className="link" href={person.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a className="link" href={`mailto:${person.email}`}>
                  Open mail app
                </a>
              </div>
            </div>
            <AskChat />
          </div>
        </Shot>
      </main>

      <footer className="credits">
        <p>© {new Date().getFullYear()} {person.fullName}. Shot in Next.js, Three.js and Motion.</p>
      </footer>

      <Drawer p={open} onClose={() => setOpen(null)} />
    </>
  );
}
