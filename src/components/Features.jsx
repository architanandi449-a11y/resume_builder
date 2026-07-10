import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Copy, Download, Gauge, Layers } from "lucide-react";
import GlassCard from "./GlassCard";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Strong action verbs",
    body: "Every bullet opens with words recruiters and ATS scanners look for — Designed, Engineered, Implemented, Automated.",
  },
  {
    icon: Layers,
    title: "Tech-aware phrasing",
    body: "Mentions React, Python, MongoDB, FastAPI and 40+ other tools the way a real resume would — naturally, not as a keyword dump.",
  },
  {
    icon: Gauge,
    title: "Measurable impact",
    body: "Adds credible, quantified outcomes where they make sense, without inventing metrics that don't fit your project.",
  },
  {
    icon: Copy,
    title: "One-click copy",
    body: "Copy a single bullet or the whole list, formatted and ready to paste straight into your resume.",
  },
  {
    icon: Download,
    title: "Download as .txt",
    body: "Keep a plain-text backup of every generated bullet set for future applications.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    body: "No paid API, no server, no account. Your project details never leave your browser.",
  },
];

export default function Features() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-xl text-center"
        >
          <h2 className="font-display text-3xl text-paper-100 sm:text-4xl">
            Built for the resume, not a demo
          </h2>
          <p className="mt-3 font-body text-paper-400">
            Everything here exists to make one paragraph of rambling
            description into bullets a hiring manager will actually read.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <GlassCard className="h-full p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brass-400/25 bg-brass-400/[0.08] text-brass-300">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg text-paper-100">{f.title}</h3>
                <p className="mt-2 font-body text-[14.5px] leading-relaxed text-paper-400">
                  {f.body}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
