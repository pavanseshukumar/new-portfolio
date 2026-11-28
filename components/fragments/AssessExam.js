"use client";

import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

const code = `from collections import Counter
import heapq

def top_k_frequent(nums: list[int], k: int) -> list[int]:
    """Return the k most frequent values, most frequent first."""
    counts = Counter(nums)
    return [n for n, _ in heapq.nlargest(k, counts.items(),
                                          key=lambda p: p[1])]
`;

function useClock(start, running) {
  const [s, setS] = useState(start);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setS((v) => (v > 0 ? v - 1 : start)), 1000);
    return () => clearInterval(t);
  }, [running, start]);
  const h = String(Math.floor(s / 3600)).padStart(2, "0");
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const sec = String(s % 60).padStart(2, "0");
  return `${h}:${m}:${sec}`;
}

// The coding question of a proctored Assess Pro exam: the moving picture of the page.
export default function AssessExam() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const still = useReducedMotion();
  const [n, setN] = useState(code.length);
  const clock = useClock(42 * 60 + 17, inView && !still);

  useEffect(() => {
    if (still || !inView) return;
    setN(0);
    let i = 0;
    const t = setInterval(() => {
      i += 2;
      setN(i);
      if (i >= code.length + 120) i = 0; // hold the finished answer, then type it again
    }, 45);
    return () => clearInterval(t);
  }, [inView, still]);

  const shown = code.slice(0, Math.min(n, code.length));
  const lines = shown.split("\n");
  const done = n >= code.length;

  return (
    <div className="ui exam" data-ui ref={ref}>
      <div className="ui-bar">
        <strong>Assess Pro</strong>
        <span>Full-stack developer assessment</span>
        <span className="ui-spacer" />
        <span className="ui-pill ui-ok">Fullscreen on</span>
        <span className="ui-pill">Tab switches: 0</span>
        <span className="ui-timer">{clock}</span>
      </div>
      <div className="exam-body">
        <aside className="exam-q">
          <p className="ui-dim">Question 7 of 20 · Coding · 15 marks</p>
          <h3>Top k frequent elements</h3>
          <p>
            Given an integer array <code>nums</code> and an integer <code>k</code>, return the <code>k</code> most
            frequent elements, most frequent first.
          </p>
          <p className="ui-dim">Example</p>
          <pre className="ui-code-sm"><code>{`nums = [1,1,1,2,2,3], k = 2
→ [1, 2]`}</code></pre>
          <div className="exam-nav">
            {Array.from({ length: 20 }, (_, i) => (
              <span key={i} className={i < 6 ? "q-done" : i === 6 ? "q-now" : ""}>
                {i + 1}
              </span>
            ))}
          </div>
        </aside>
        <div className="exam-editor">
          <div className="ui-tabs">
            <span className="on">solution.py</span>
            <span>Python 3.12</span>
            <span className="ui-spacer" />
            <span className="ui-dim">Auto-saved {done ? "just now" : "4s ago"}</span>
          </div>
          <pre className="editor">
            <code>
              {lines.map((l, i) => (
                <span className="line" key={i}>
                  <span className="ln">{i + 1}</span>
                  {l}
                  {i === lines.length - 1 && <span className="caret" aria-hidden />}
                </span>
              ))}
            </code>
          </pre>
          <div className="exam-run">
            <span className={done ? "ui-pill ui-ok" : "ui-pill"}>{done ? "4 / 4 tests passed" : "Running when you stop typing"}</span>
            <span className="ui-spacer" />
            <span className="ui-btn ghost">Run</span>
            <span className="ui-btn">Submit answer</span>
          </div>
        </div>
      </div>
    </div>
  );
}
