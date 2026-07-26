import { motion, useReducedMotion } from "framer-motion";
import { useTypewriter } from "../hooks/useTypewriter";
import { profile, typewriterPhrases } from "../data/content";
import PipelineAnimation from "./PipelineAnimation";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const typed = useTypewriter(typewriterPhrases, { reducedMotion: !!prefersReducedMotion });

  return (
    <header id="top" className="relative overflow-hidden border-b border-line">
      <PipelineAnimation className="absolute inset-0 opacity-40 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-32 md:pt-40 md:pb-44">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4"
        >
          {profile.role} · {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-sans font-extrabold text-4xl md:text-6xl text-text max-w-3xl leading-tight"
        >
          {profile.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 h-14 md:h-10"
        >
          <p className="font-mono text-base md:text-xl text-muted">
            <span className="text-text">building</span>{" "}
            <span className="text-accent">{typed}</span>
            <span className="inline-block w-[2px] h-[1em] bg-accent ml-1 align-middle animate-pulse" />
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-md bg-accent text-ink font-mono text-sm font-semibold hover:shadow-[0_0_24px_var(--color-accent-dim)] hover:-translate-y-0.5 active:scale-95 transition-all"
          >
            View Work
          </a>
          <a
            href={profile.resume}
            download
            className="px-6 py-3 rounded-md border border-line text-text font-mono text-sm hover:border-accent hover:text-accent hover:-translate-y-0.5 active:scale-95 transition-all"
          >
            Résumé
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="px-6 py-3 rounded-md border border-line text-text font-mono text-sm hover:border-accent hover:text-accent hover:-translate-y-0.5 active:scale-95 transition-all"
          >
            Say Hello
          </a>
        </motion.div>
      </div>
    </header>
  );
}
