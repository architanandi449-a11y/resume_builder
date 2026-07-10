import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, PenLine } from "lucide-react";
import { useTypewriter } from "../utils/useTypewriter";
import GlassCard from "./GlassCard";

// A few before/after pairs the hero cycles through — this IS the product,
// shown rather than described.
const DEMO_PAIRS = [
  {
    raw: "made a movie app with react and an api",
    verb: "Developed",
    rest: " a responsive movie discovery platform using React, integrating a third-party API for real-time data.",
  },
  {
    raw: "built a login system with node and mongodb",
    verb: "Engineered",
    rest: " a secure authentication system using Node.js and MongoDB, reducing login errors by 30%.",
  },
  {
    raw: "made a chatbot using python",
    verb: "Implemented",
    rest: " a Python-based chatbot, improving response accuracy and cutting manual support effort by 40%.",
  },
];

export default function Hero({ onStart }) {
  const [pairIndex, setPairIndex] = useState(0);
  const [phase, setPhase] = useState("raw"); // "raw" -> "typing" -> "hold"
  const current = DEMO_PAIRS[pairIndex];
  const { shown, done } = useTypewriter(phase === "typing" ? current.verb + current.rest : "", 20);

  // Cycle: show raw input (1.4s) -> type the polished bullet -> hold (2.2s) -> next pair
  useEffect(() => {
    if (phase === "raw") {
      const t = setTimeout(() => setPhase("typing"), 1400);
      return () => clearTimeout(t);
    }
  }, [phase, pairIndex]);

  useEffect(() => {
    if (phase === "typing" && done) {
      const t = setTimeout(() => {
        setPhase("raw");
        setPairIndex((i) => (i + 1) % DEMO_PAIRS.length);
      }, 2200);
      return () => clearTimeout(t);
    }
  }, [phase, done]);

  const typedVerb = shown.slice(0, current.verb.length);
  const typedRest = shown.slice(current.verb.length);

  return (
    <section className="relative isolate overflow-hidden bg-textured px-6 pb-24 pt-20 sm:pt-28">
      {/* Ambient warm glow behind the headline, subject-appropriate not decorative */}
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-16 lg:flex-row lg:items-center lg:gap-12">
        {/* Left: thesis headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs tracking-wide text-brass-300">
            <PenLine className="h-3.5 w-3.5" />
            No paid API · runs entirely in your browser
          </span>

          <h1 className="font-display text-[2.5rem] leading-[1.08] tracking-tight text-paper-100 sm:text-5xl lg:text-[3.4rem]">
            Turn what you did
            <br />
            into what they'll{" "}
            <span className="text-brass-400">hire you for</span>.
          </h1>

          <p className="mx-auto mt-6 max-w-md font-body text-base leading-relaxed text-paper-400 lg:mx-0">
            Describe your project in plain words. Get back sharp, ATS-friendly
            resume bullets — built from real action verbs and the
            technologies you actually used.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <button onClick={onStart} className="btn-primary">
              Write my bullets
              <ArrowDown className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs text-paper-500">
              takes about 20 seconds
            </span>
          </div>
        </motion.div>

        {/* Right: signature element — the transformation demo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="w-full max-w-md flex-1"
        >
          <GlassCard className="p-6 sm:p-7">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-500">
              What you type
            </p>
            <div className="min-h-[2.75rem] rounded-lg border border-white/8 bg-ink-950/50 px-4 py-3 font-mono text-[13px] text-paper-400">
              {phase === "raw" ? current.raw : current.raw}
            </div>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/10" />
              <span className="font-mono text-[11px] text-brass-400">becomes</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-500">
              Resume bullet
            </p>
            <div className="min-h-[5.5rem] rounded-lg border border-brass-400/25 bg-brass-400/[0.05] px-4 py-3 font-body text-[14.5px] leading-relaxed text-paper-100">
              <span className="font-semibold text-brass-300 underline decoration-brass-400/50 decoration-2 underline-offset-4">
                {typedVerb}
              </span>
              <span>{typedRest}</span>
              {phase === "typing" && !done && (
                <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-blink bg-brass-400 align-middle" />
              )}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
