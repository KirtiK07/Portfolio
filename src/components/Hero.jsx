import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Icon from "./Icons";
import { profile } from "../data";

const NeuralOrb = lazy(() => import("./NeuralOrb"));

function Typewriter({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const done = !del && text === word;
    const empty = del && text === "";
    const t = setTimeout(() => {
      if (done) return setDel(true);
      if (empty) { setDel(false); return setI((n) => n + 1); }
      setText(word.slice(0, text.length + (del ? -1 : 1)));
    }, done ? 1600 : del ? 35 : 70);
    return () => clearTimeout(t);
  }, [text, del, i, words]);

  return (
    <span className="text-gradient">
      {text}
      <span className="inline-block w-[3px] h-[0.9em] bg-accent2 ml-1 align-middle animate-pulse" />
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute inset-0 grid-bg" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-10 pt-28 sm:pt-36 grid lg:grid-cols-[1.1fr_0.9fr] gap-6 items-center min-h-screen">
        <div className="flex gap-5">
          <div className="hidden sm:flex flex-col items-center pt-3">
            <div className="w-5 h-5 rounded-full bg-accent shadow-[0_0_20px_#8b5cf6]" />
            <div className="w-1 h-56 sm:h-80 bg-gradient-to-b from-accent to-transparent" />
          </div>

          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs sm:text-sm text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Open to full-time roles
            </span>
            <h1 className="mt-5 font-black text-white text-[40px] leading-[1.1] sm:text-6xl lg:text-7xl">
              Hi, I'm <span className="text-accent">{profile.firstName}</span>
            </h1>
            <p className="mt-4 text-xl sm:text-3xl font-semibold text-white min-h-[2.4em] sm:min-h-[1.5em]">
              I work on <Typewriter words={profile.roles} />
            </p>
            <p className="mt-4 max-w-xl text-muted text-base sm:text-lg leading-relaxed">{profile.tagline}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-xl bg-accent px-6 py-3 font-semibold text-white shadow-[0_10px_40px_-10px_#8b5cf6] hover:bg-violet-500 transition">
                View my work
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white hover:bg-white/10 transition">
                <Icon name="download" className="w-4 h-4" /> Download resume
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4 text-muted">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white transition"><Icon name="github" className="w-6 h-6" /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white transition"><Icon name="linkedin" className="w-6 h-6" /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-white transition"><Icon name="mail" className="w-6 h-6" /></a>
              <span className="text-sm">· {profile.location}</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}
          className="h-[320px] sm:h-[420px] lg:h-[540px] -mt-6 lg:mt-0"
        >
          <Suspense fallback={null}><NeuralOrb /></Suspense>
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll to about" className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex">
        <div className="w-[34px] h-[60px] rounded-3xl border-4 border-muted/60 flex justify-center p-2">
          <motion.div animate={{ y: [0, 22, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="w-3 h-3 rounded-full bg-muted" />
        </div>
      </a>
    </section>
  );
}
