import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

/** Shown while bullets are being "generated" (a brief simulated delay). */
export default function GeneratingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex items-center gap-3 rounded-xl border border-white/8 bg-ink-950/40 px-5 py-4 font-mono text-[13px] text-paper-400"
    >
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
      >
        <Sparkles className="h-4 w-4 text-brass-400" />
      </motion.span>
      Writing your bullets
      <span className="flex gap-0.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1 w-1 rounded-full bg-brass-400"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.15 }}
          />
        ))}
      </span>
    </motion.div>
  );
}
