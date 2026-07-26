import { motion } from "framer-motion";
import { about } from "../data/content";

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24 md:py-32 border-b border-line">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3"
      >
        01 · About
      </motion.p>

      <div className="grid md:grid-cols-[1.3fr_1fr] gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-lg md:text-xl text-text leading-relaxed">{about.summary}</p>
          <p className="mt-6 text-sm text-muted leading-relaxed border-l-2 border-accent/40 pl-4">
            {about.extra}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-5"
        >
          {about.education.map((e) => (
            <div key={e.degree} className="bg-panel border border-line rounded-lg p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-accent mb-1">{e.date}</p>
              <p className="text-text font-semibold">{e.degree}</p>
              <p className="text-muted text-sm mt-1">{e.org}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
