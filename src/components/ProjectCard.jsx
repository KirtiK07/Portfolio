import { useState } from "react";
import { motion } from "framer-motion";
import MiniFlow from "./MiniFlow";

export default function ProjectCard({ project, index, featured = false }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`group relative flex flex-col gap-4 rounded-lg border p-6 bg-panel transition-colors ${
        featured ? "border-accent/30" : "border-line hover:border-accent/40"
      }`}
    >
      {project.live && (
        <span className="absolute top-6 right-6 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent">
          <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_6px_var(--color-accent)]" />
          Live
        </span>
      )}

      <div>
        <h3 className="font-sans font-semibold text-lg text-text group-hover:text-accent transition-colors">
          {project.name}
        </h3>
        <p className="font-mono text-xs text-accent/80 mt-1">{project.tagline}</p>
      </div>

      <p className="text-sm text-muted leading-relaxed">{project.description}</p>

      <div className="min-h-[30px]">
        <MiniFlow steps={project.flow} active={hovered} />
      </div>

      <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
        {project.stack.map((s) => (
          <span key={s} className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-ink border border-line text-muted">
            {s}
          </span>
        ))}
      </div>

      <div className="flex gap-4 pt-1">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-mono text-muted hover:text-accent border-b border-line hover:border-accent transition-colors"
        >
          GitHub ↗
        </a>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-muted hover:text-accent border-b border-line hover:border-accent transition-colors"
          >
            Live demo ↗
          </a>
        )}
      </div>
    </motion.article>
  );
}
