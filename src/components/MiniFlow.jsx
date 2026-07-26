import { motion } from "framer-motion";

/**
 * A small "how it works" step sequence, reused across every project card
 * instead of five bespoke hover animations. `active` (driven by the
 * parent card's hover state) controls whether it's shown.
 */
export default function MiniFlow({ steps, active }) {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {steps.map((step, i) => (
        <motion.span
          key={step}
          initial={false}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ duration: 0.25, delay: active ? i * 0.08 : 0 }}
          className="flex items-center gap-1.5"
        >
          <span className="font-mono text-[10.5px] px-2 py-1 rounded bg-ink border border-accent/30 text-accent whitespace-nowrap">
            {step}
          </span>
          {i < steps.length - 1 && <span className="text-accent/50 text-xs">→</span>}
        </motion.span>
      ))}
    </div>
  );
}
