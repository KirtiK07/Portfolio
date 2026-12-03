import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icons";
import { fadeUp, SectionHead, Tilt } from "./Motion";
import { profile, projects } from "../data";

function Cover({ p, big }) {
  return (
    <div className={`relative w-full ${big ? "h-48 sm:h-56" : "h-44"} rounded-2xl overflow-hidden bg-gradient-to-br ${p.gradient}`}>
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div className="absolute -right-6 -bottom-8 text-white/10">
        <Icon name={p.icon} className="w-44 h-44" />
      </div>
      <div className="absolute left-5 top-5 w-12 h-12 rounded-xl bg-night/60 backdrop-blur grid place-items-center text-white border border-white/10">
        <Icon name={p.icon} className="w-6 h-6" />
      </div>
      <div className="absolute left-5 bottom-4">
        <div className="text-3xl font-extrabold text-white drop-shadow">{p.metric.value}</div>
        <div className="text-xs uppercase tracking-wider text-white/75">{p.metric.label}</div>
      </div>
    </div>
  );
}

function LinkButtons({ p, onClick }) {
  return (
    <div className="flex flex-wrap gap-3" onClick={onClick}>
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500 transition">
          <Icon name="external" className="w-4 h-4" /> Live demo
        </a>
      )}
      <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 transition">
        <Icon name="github" className="w-4 h-4" /> Source code
      </a>
    </div>
  );
}

function Modal({ p, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
    >
      <motion.div
        role="dialog" aria-modal="true" aria-label={p.name}
        initial={{ y: 60, opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 60, opacity: 0 }}
        transition={{ type: "spring", damping: 26, stiffness: 260 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-panel border border-white/10 p-5 sm:p-7 shadow-card"
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 w-10 h-10 rounded-full bg-night/70 border border-white/10 grid place-items-center text-white hover:bg-night">
          <Icon name="close" />
        </button>
        <Cover p={p} big />
        <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-white">{p.name}</h3>
        <p className="text-soft font-medium">{p.subtitle}</p>
        <p className="mt-4 text-muted leading-relaxed">{p.summary}</p>

        <h4 className="mt-6 text-sm uppercase tracking-widest text-white/70 font-semibold">Highlights</h4>
        <ul className="mt-3 space-y-3">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-white/90 text-[15px] leading-relaxed">
              <span className="mt-2 w-2 h-2 shrink-0 rounded-full bg-accent2" /> {h}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t.name} className={`text-xs font-medium rounded-full bg-white/5 border border-white/10 px-3 py-1 ${t.color}`}>#{t.name}</span>
          ))}
        </div>

        <div className="mt-7"><LinkButtons p={p} /></div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);

  return (
    <section id="projects" className="section-pad">
      <SectionHead eyebrow="My work" title="Projects" />
      <motion.p {...fadeUp(0.1)} className="mt-5 max-w-3xl text-muted text-base sm:text-lg leading-8">
        A selection of my strongest work — each one built end to end and measured against a baseline. Click any card for the details,
        or jump straight to the live demo and source code.
      </motion.p>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {projects.map((p, i) => (
          <motion.div key={p.name} {...fadeUp(0.08 * (i % 3))}>
            <Tilt max={6} className="h-full">
              <div
                role="button" tabIndex={0}
                onClick={() => setOpen(p)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(p))}
                className="group h-full flex flex-col cursor-pointer rounded-3xl bg-panel border border-white/10 p-5 shadow-card hover:border-accent/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Cover p={p} />
                <h3 className="mt-5 text-white text-xl font-bold group-hover:text-soft transition-colors">{p.name}</h3>
                <p className="text-sm text-soft/80 font-medium">{p.subtitle}</p>
                <p className="mt-3 text-muted text-[14px] leading-relaxed flex-1">{p.summary}</p>
                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                  {p.tags.map((t) => (
                    <span key={t.name} className={`text-[13px] ${t.color}`}>#{t.name}</span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <LinkButtons p={p} onClick={(e) => e.stopPropagation()} />
                </div>
                <span className="mt-4 text-xs text-muted group-hover:text-white transition">Click for details →</span>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>

      <motion.div {...fadeUp()} className="mt-10 text-center">
        <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-soft hover:text-white font-medium">
          <Icon name="github" /> More on GitHub
        </a>
      </motion.div>

      <AnimatePresence>{open && <Modal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
