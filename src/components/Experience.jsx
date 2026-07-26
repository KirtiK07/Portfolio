import { motion } from "framer-motion";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-24 md:py-32 border-b border-line">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3"
      >
        02 · Experience
      </motion.p>
      <h2 className="font-sans font-bold text-2xl md:text-3xl text-text mb-12">Three internships, three different problems</h2>

      <div className="flex flex-col">
        {experience.map((job, i) => (
          <motion.div
            key={job.org}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className={`relative pl-8 ${i === experience.length - 1 ? "pb-0" : "pb-12"} border-l ${
              i === experience.length - 1 ? "border-transparent" : "border-line"
            }`}
          >
            <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-accent shadow-[0_0_10px_var(--color-accent-dim)]" />
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <div>
                <h3 className="font-sans font-semibold text-lg text-text">{job.role}</h3>
                <p className="font-mono text-sm text-accent">{job.org}</p>
              </div>
              <span className="font-mono text-xs text-muted whitespace-nowrap">{job.date}</span>
            </div>
            <ul className="flex flex-col gap-1.5 mt-2">
              {job.bullets.map((b) => (
                <li key={b} className="text-sm text-muted leading-relaxed pl-4 relative before:content-['▸'] before:absolute before:left-0 before:text-accent">
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
