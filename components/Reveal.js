"use client";

import { motion, useReducedMotion } from "motion/react";

const ease = [0.16, 1, 0.3, 1];

// Children rise into place once, in reading order. Without script, a <noscript> style in the
// layout un-hides anything that starts hidden.
export function Reveal({ as = "div", children, delay = 0, y = 28, className, ...rest }) {
  const still = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={still ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  );
}

export function Stagger({ as = "div", children, className, gap = 0.075, ...rest }) {
  const still = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={still ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      {...rest}
    >
      {children}
    </M>
  );
}

export function Item({ as = "div", children, className, y = 24, ...rest }) {
  const M = motion[as];
  return (
    <M
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
      }}
      {...rest}
    >
      {children}
    </M>
  );
}
