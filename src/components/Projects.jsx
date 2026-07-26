import { motion } from "framer-motion";
import { projects } from "../data/content";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const featured = projects.filter((p) => p.live);
  const rest = projects.filter((p) => !p.live);

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24 md:py-32 border-b border-line">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3"
      >
        04 · Projects
      </motion.p>
      <h2 className="font-sans font-bold text-2xl md:text-3xl text-text mb-2">Systems, not just screens</h2>
      <p className="text-muted text-sm mb-12">Hover a card to see how it actually works.</p>

      <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4">Live &amp; deployed</p>
      <div className="grid md:grid-cols-2 gap-5 mb-14">
        {featured.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} featured />
        ))}
      </div>

      <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4">More projects</p>
      <div className="grid md:grid-cols-3 gap-5">
        {rest.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
