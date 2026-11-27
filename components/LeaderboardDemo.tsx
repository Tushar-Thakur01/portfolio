"use client";

import { useEffect, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";

/**
 * MOCK DEMO. Everything here is simulated in the browser with random numbers.
 * There is no backend, no database and no real data. It only illustrates a
 * live-updating ranked list.
 */
const PLAYERS = ["alpha", "bravo", "charlie", "delta", "echo", "foxtrot", "golf", "hotel"];

const initial = () => PLAYERS.map((name, i) => ({ name, score: 1200 - i * 90 }));

export function LeaderboardDemo() {
  const reduce = useReducedMotion();
  const [rows, setRows] = useState(initial);
  const [running, setRunning] = useState(false);

  // Start automatically unless the user prefers reduced motion.
  useEffect(() => {
    setRunning(!reduce);
  }, [reduce]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setRows((prev) => {
        const i = Math.floor(Math.random() * prev.length);
        const gain = 20 + Math.floor(Math.random() * 140);
        return prev.map((r, idx) => (idx === i ? { ...r, score: r.score + gain } : r));
      });
    }, 1100);
    return () => clearInterval(id);
  }, [running]);

  const sorted = [...rows].sort((a, b) => b.score - a.score);

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-muted">
            <span className="text-accent">$</span> ./demo --mock
          </p>
          <h3 className="font-mono text-lg font-bold">Live leaderboard simulation</h3>
          <p className="mt-1 text-sm text-muted">
            Mock data only: scores are random and generated in your browser. No backend involved.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          aria-pressed={running}
          className="min-h-[44px] rounded border border-border px-4 font-mono text-sm hover:border-accent hover:text-accent"
        >
          {running ? "pause" : "play"}
        </button>
      </div>

      <LayoutGroup>
        <ol className="mt-4 space-y-1.5" aria-label="Simulated leaderboard" aria-live="off">
          {sorted.map((r, i) => (
            <motion.li
              key={r.name}
              layout={!reduce}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between rounded border border-border px-3 py-2 font-mono text-sm"
            >
              <span>
                <span className="inline-block w-6 text-muted">{i + 1}.</span>
                <span className={i === 0 ? "text-accent" : ""}>{r.name}</span>
              </span>
              <span className="tabular-nums">{r.score.toLocaleString()}</span>
            </motion.li>
          ))}
        </ol>
      </LayoutGroup>
    </div>
  );
}
