import { motion } from "framer-motion";

/**
 * GlassCard — the shared glassmorphism surface used across the app.
 * Keeping this in one place means every panel (form, results, features)
 * shares identical blur/border/shadow treatment.
 */
export default function GlassCard({ children, className = "", ...motionProps }) {
  return (
    <motion.div className={`glass-panel ${className}`} {...motionProps}>
      {children}
    </motion.div>
  );
}
