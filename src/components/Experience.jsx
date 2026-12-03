import { motion } from "framer-motion";
import { SectionHead } from "./Motion";
import { experiences } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <SectionHead eyebrow="What I have done so far" title="Experience" />

      <div className="relative mt-14">
        <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 bg-gradient-to-b from-accent via-accent2 to-pink-500 rounded" />
        <div className="flex flex-col gap-12">
          {experiences.map((e, i) => {
            const left = i % 2 === 0;
            return (
              <div key={e.title} className="relative md:grid md:grid-cols-2 md:gap-14">
                <div
                  className="absolute left-5 md:left-1/2 top-6 -translate-x-1/2 w-12 h-12 rounded-full grid place-items-center text-sm font-bold border-4 border-night z-10"
                  style={{ background: e.color, boxShadow: `0 0 25px ${e.color}` }}
                >
                  {e.initials}
                </div>

                <p className={`hidden md:block pt-8 text-muted font-semibold ${left ? "md:order-2" : "text-right"}`}>{e.date}</p>

                <motion.div
                  initial={{ opacity: 0, x: left ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}
                  className={`ml-14 md:ml-0 ${left ? "md:order-1" : ""}`}
                >
                  <div className="relative rounded-2xl bg-panel2 border border-white/10 p-6 shadow-card" style={{ borderTop: `3px solid ${e.color}` }}>
                    <p className="md:hidden text-xs text-muted font-semibold mb-2">{e.date}</p>
                    <h3 className="text-white text-xl sm:text-2xl font-bold">{e.title}</h3>
                    <p className="text-soft font-medium mt-1">{e.company}</p>
                    {e.note && <p className="text-muted text-sm mt-1 italic">{e.note}</p>}
                    <ul className="mt-4 list-disc ml-5 space-y-2">
                      {e.points.map((p) => (
                        <li key={p} className="text-white/85 text-[14px] sm:text-[15px] leading-relaxed pl-1">{p}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
