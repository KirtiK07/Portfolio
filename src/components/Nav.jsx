import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/content";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-ink/85 border-b border-line">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#top" className="font-mono text-sm text-text tracking-tight">
          <span className="text-accent">&gt;</span> {profile.name}
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="text-muted hover:text-accent transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden w-9 h-9 grid place-items-center rounded-full border border-line active:scale-90 transition-transform"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="font-mono text-accent">{open ? "×" : "≡"}</span>
        </button>
      </div>

      {open && (
        <motion.ul
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="md:hidden flex flex-col gap-1 px-6 pb-4 font-mono text-sm uppercase tracking-widest overflow-hidden"
        >
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block py-2 text-muted hover:text-accent transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </nav>
  );
}
