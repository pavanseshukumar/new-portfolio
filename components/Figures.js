"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { figures } from "@/lib/content";
import { Reveal, Stagger, Item } from "./Reveal";

function Count({ value, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const [n, setN] = useState(value);
  useEffect(() => {
    if (!inView || still) return;
    const c = animate(0, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, still, value]);
  return (
    <span ref={ref}>
      {prefix}
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function Figures() {
  return (
    <section className="figures" id="figures" aria-labelledby="fig-h">
      <div className="wrap fig-grid">
        <div className="fig-main">
          <Reveal as="h2" id="fig-h" className="fig-h">
            What the work moved
          </Reveal>
          <Stagger as="dl" className="fig-list" gap={0.09}>
            {figures.map((f) => (
              <Item className="fig-row" key={f.text}>
                <dt>
                  <Count value={f.value} prefix={f.prefix} suffix={f.suffix} />
                </dt>
                <dd>{f.text}</dd>
              </Item>
            ))}
          </Stagger>
        </div>
        <Reveal className="fig-side" delay={0.2}>
          <div className="ui card" data-ui>
            <div className="ui-bar">
              <strong>Happily Health</strong>
              <span className="ui-spacer" />
              <span className="ui-dim">Release 1</span>
            </div>
            <p className="ui-big">10,000+ downloads</p>
            <p className="ui-dim">Built by a team of four · feature time cut by 30%</p>
          </div>
          <div className="ui card" data-ui>
            <div className="ui-bar">
              <strong>CredR operations</strong>
            </div>
            <p className="ui-big">~15 hours a week</p>
            <p className="ui-dim">saved by the dealer management tool</p>
          </div>
          <div className="ui card" data-ui>
            <div className="ui-bar">
              <strong>MyCLNQ on Google Play</strong>
            </div>
            <p className="ui-big">4.0 stars · 99.9% uptime</p>
            <p className="ui-dim">25% shorter waits with booking and clinic locator</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
