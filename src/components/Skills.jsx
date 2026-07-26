import { motion, useReducedMotion } from "framer-motion";
import { skillGroups } from "../data/content";

const RING_RADII = [16, 30, 44]; // percent, inner -> outer

function ringPositions(skills, radius) {
  return skills.map((skill, i) => {
    const angle = (2 * Math.PI * i) / skills.length - Math.PI / 2;
    return {
      skill,
      x: 50 + radius * Math.cos(angle),
      y: 50 + radius * Math.sin(angle),
    };
  });
}

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-24 md:py-32 border-b border-line">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3"
      >
        03 · Skills
      </motion.p>
      <h2 className="font-sans font-bold text-2xl md:text-3xl text-text mb-12">The stack behind the systems</h2>

      {/* Orbit layout, wide screens only */}
      <div className="hidden md:block relative w-full aspect-square max-w-[640px] mx-auto">
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
          {RING_RADII.map((r, i) => (
            <motion.circle
              key={r}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke="var(--color-line)"
              strokeWidth="0.3"
              strokeDasharray="1 3"
              style={prefersReducedMotion ? undefined : { transformOrigin: "50% 50%" }}
              animate={prefersReducedMotion ? undefined : { rotate: i % 2 === 0 ? 360 : -360 }}
              transition={prefersReducedMotion ? undefined : { duration: 40 + i * 15, repeat: Infinity, ease: "linear" }}
            />
          ))}
        </svg>

        <div className="absolute inset-0 grid place-items-center">
          <div className="w-20 h-20 rounded-full bg-panel border border-accent/40 grid place-items-center font-mono text-accent text-xs text-center leading-tight shadow-[0_0_30px_var(--color-accent-dim)]">
            AI/ML
            <br />
            Core
          </div>
        </div>

        {skillGroups.map((group, gi) => {
          const positions = ringPositions(group.skills, RING_RADII[gi]);
          return positions.map((p, i) => (
            <motion.div
              key={`${group.id}-${p.skill}`}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.35, delay: (gi * group.skills.length + i) * 0.03 }}
              whileHover={{ scale: 1.12 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-panel border border-line hover:border-accent text-[11px] font-mono text-text hover:text-accent whitespace-nowrap transition-colors cursor-default"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              {p.skill}
            </motion.div>
          ));
        })}
      </div>

      {/* Grouped list, mobile fallback */}
      <div className="md:hidden flex flex-col gap-8">
        {skillGroups.map((group) => (
          <div key={group.id}>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-3">{group.label}</p>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-full bg-panel border border-line text-[12px] font-mono text-text">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
