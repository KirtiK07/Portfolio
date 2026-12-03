import { motion } from "framer-motion";
import Icon from "./Icons";
import { fadeUp, SectionHead, Tilt } from "./Motion";
import { profile, stats } from "../data";

const services = [
  { title: "Machine Learning", icon: "ml" },
  { title: "Deep Learning & NLP", icon: "nlp" },
  { title: "Generative AI & Agents", icon: "spark" },
  { title: "Data Science & Analytics", icon: "chart" },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <SectionHead eyebrow="Introduction" title="Overview" />
      <motion.p {...fadeUp(0.1)} className="mt-5 max-w-3xl text-muted text-base sm:text-lg leading-8">
        {profile.about}
      </motion.p>

      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} {...fadeUp(0.05 * i)} className="rounded-2xl border border-white/10 bg-panel/70 px-5 py-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-gradient">{s.value}</div>
            <div className="text-sm text-muted mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <motion.div key={s.title} {...fadeUp(0.1 + i * 0.1)}>
            <Tilt className="gradient-border p-[1px] rounded-[20px] shadow-card">
              <div className="bg-panel rounded-[20px] py-10 px-8 min-h-[230px] flex flex-col items-center justify-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-accent/15 grid place-items-center text-soft">
                  <Icon name={s.icon} className="w-9 h-9" />
                </div>
                <h3 className="text-white text-lg font-bold text-center">{s.title}</h3>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
