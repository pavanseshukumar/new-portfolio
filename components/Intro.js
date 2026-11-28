"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Reveal } from "./Reveal";
import AssessExam from "./fragments/AssessExam";

export default function Intro() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.86, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section className="intro" ref={ref} aria-labelledby="intro-h">
      <div className="wrap intro-grid">
        <Reveal as="h2" id="intro-h" className="intro-h">
          Screens where people meet&nbsp;AI.
        </Reveal>
        <div className="intro-caps">
          <Reveal as="p" delay={0.08}>
            Software Development Engineer II at Aspire Infolabs since August 2018.
          </Reveal>
          <Reveal as="p" delay={0.16}>
            Proctored exams, chat assistants, payments and apps with ten thousand downloads.
          </Reveal>
        </div>
      </div>
      <motion.div className="panorama" style={still ? undefined : { scale, y }}>
        <AssessExam />
      </motion.div>
    </section>
  );
}
