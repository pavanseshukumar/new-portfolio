"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import AskChat from "./AskChat";
import { person } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1];
// the name is cut into three blocks; each leaves at its own pace as the page scrolls,
// so the monument comes apart as you move into the work
const letters = ["PA", "V", "AN"];
const drift = [-22, -42, -14];

function Letter({ ch, i, progress, still }) {
  const y = useTransform(progress, [0, 1], ["0%", `${drift[i]}%`]);
  return (
    <span className="mono-mask">
      <motion.span className="mono-letter" style={still ? undefined : { y }}>
        <motion.span
          style={{ display: "inline-block" }}
          initial={still ? false : { y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.95, ease, delay: 0.1 + i * 0.09 }}
        >
          {ch}
        </motion.span>
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const chatY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <header className="hero" ref={ref}>
      <nav className="nav" aria-label="Main">
        <a href="#top" className="wordmark">
          {person.name}
        </a>
        <ul className="nav-links">
          <li><a href="#work">Work</a></li>
          <li><a href="#figures">Figures</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#stack">Stack</a></li>
        </ul>
        <a className="btn btn-small" href="#contact">
          Contact
        </a>
      </nav>

      <div className="hero-copy">
        <motion.p
          className="lead"
          initial={still ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.55 }}
        >
          Full-stack developer. Seven years of React, Next.js and Node.js, building AI-driven web apps and
          the chat interfaces people use them through.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={still ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.65 }}
        >
          <a className="btn" href="#work">
            See the work
          </a>
          <a className="text-link" href={person.resume} download>
            Download résumé <span aria-hidden>↓</span>
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-chat"
        style={still ? undefined : { y: chatY }}
        initial={still ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.75 }}
      >
        <AskChat />
      </motion.div>

      <h1 className="monument">
        {letters.map((ch, i) => (
          <Letter key={i} ch={ch} i={i} progress={scrollYProgress} still={still} />
        ))}
        <span className="sr-only"> Seshu Kumar, developer</span>
      </h1>
    </header>
  );
}
