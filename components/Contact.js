"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { person } from "@/lib/content";
import { Reveal } from "./Reveal";

export default function Contact() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "0%"]);
  const [local, domain] = person.email.split("@");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section className="contact" id="contact" ref={ref} aria-labelledby="contact-h">
      <div className="contact-top">
        <Reveal as="h2" id="contact-h" className="contact-h">
          Hiring for React, Next.js or an AI interface? Write to me.
        </Reveal>
        <button type="button" className="btn btn-invert" onClick={copy}>
          {copied ? "Copied" : "Copy address"}
        </button>
      </div>
      <motion.a
        className="email"
        href={`mailto:${person.email}?subject=Hello%20Pavan`}
        style={still ? undefined : { x }}
      >
        <span className="email-local">
          {local.slice(0, 10)}
          <wbr />
          {local.slice(10)}@
        </span>
        <span>{domain}</span>
      </motion.a>
      <div className="contact-foot">
        <p>Based in India</p>
        <p>
          <a href={person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={person.resume} download>
            Résumé (PDF)
          </a>
        </p>
      </div>
    </section>
  );
}
