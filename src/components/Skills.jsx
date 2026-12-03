import { motion } from "framer-motion";
import Icon from "./Icons";
import { fadeUp, SectionHead } from "./Motion";
import { education, leadership, publication, skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <SectionHead eyebrow="What I work with" title="Skills" />

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((g, i) => (
          <motion.div key={g.group} {...fadeUp(0.06 * i)} className="rounded-2xl bg-panel/80 border border-white/10 p-6 hover:border-accent/50 transition-colors">
            <h3 className="text-white font-bold text-lg">{g.group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="rounded-lg bg-accent/10 border border-accent/25 px-3 py-1.5 text-sm text-soft">{s}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div {...fadeUp()} className="gradient-border p-[1px] rounded-3xl">
          <div className="h-full rounded-3xl bg-panel p-7">
            <div className="flex items-center gap-3 text-soft"><Icon name="paper" className="w-6 h-6" /><span className="eyebrow !text-soft">Research & Publications</span></div>
            <h3 className="mt-4 text-white text-lg sm:text-xl font-bold leading-snug">{publication.title}</h3>
            <p className="mt-3 text-muted">{publication.venue}</p>
            <p className="mt-1 text-accent2 font-semibold">{publication.date}</p>
          </div>
        </motion.div>

        <motion.div {...fadeUp(0.1)} className="rounded-3xl bg-panel border border-white/10 p-7">
          <div className="flex items-center gap-3 text-soft"><Icon name="cap" className="w-6 h-6" /><span className="eyebrow !text-soft">Education</span></div>
          <div className="mt-4 space-y-5">
            {education.map((e) => (
              <div key={e.degree}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="text-white font-bold text-lg">{e.degree}</h3>
                  <span className="text-muted text-sm">{e.date}</span>
                </div>
                <p className="text-muted">{e.school}</p>
                <p className="text-accent2 text-sm font-semibold">{e.score}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp(0.15)} className="lg:col-span-2 rounded-3xl bg-panel border border-white/10 p-7">
          <div className="flex items-center gap-3 text-soft"><Icon name="star" className="w-6 h-6" /><span className="eyebrow !text-soft">Leadership & Activities</span></div>
          <ul className="mt-4 grid md:grid-cols-2 gap-4">
            {leadership.map((l) => (
              <li key={l} className="flex gap-3 text-white/85 leading-relaxed"><span className="mt-2 w-2 h-2 shrink-0 rounded-full bg-accent" />{l}</li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
