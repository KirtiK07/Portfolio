import { useState } from "react";
import { motion } from "framer-motion";
import Icon from "./Icons";
import { SectionHead } from "./Motion";
import { profile } from "../data";

export default function Contact() {
  const empty = { name: "", email: "", message: "", _honey: "" };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form._honey) return; // a bot filled the hidden field
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.formEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio message from ${form.name}`,
          _replyto: form.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || "Failed");
      setStatus("sent");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  const input = "w-full rounded-xl bg-night/80 border border-white/10 px-5 py-4 text-white placeholder:text-muted/60 outline-none focus:border-accent transition";

  return (
    <section id="contact" className="section-pad">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}
          className="rounded-3xl bg-panel/90 border border-white/10 p-6 sm:p-9"
        >
          <SectionHead eyebrow="Get in touch" title="Contact" />
          <form onSubmit={submit} className="mt-8 flex flex-col gap-6">
            <label className="flex flex-col gap-2">
              <span className="text-white font-medium">Your name</span>
              <input required value={form.name} onChange={set("name")} placeholder="What's your name?" className={input} />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-white font-medium">Your email</span>
              <input required type="email" value={form.email} onChange={set("email")} placeholder="Where can I reach you?" className={input} />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-white font-medium">Message</span>
              <textarea required rows={5} value={form.message} onChange={set("message")} placeholder="Tell me about the role or project" className={input} />
            </label>
            <input type="text" tabIndex={-1} autoComplete="off" value={form._honey} onChange={set("_honey")} className="hidden" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-4">
              <button disabled={status === "sending"} className="rounded-xl bg-accent px-8 py-3 font-semibold text-white shadow-[0_10px_40px_-10px_#8b5cf6] hover:bg-violet-500 transition disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Send"}
              </button>
              <p role="status" aria-live="polite" className="text-sm">
                {status === "sent" && <span className="text-emerald-300">Thanks! Your message is on its way. I'll reply soon.</span>}
                {status === "error" && (
                  <span className="text-rose-300">
                    Couldn't send right now. Please email me at{" "}
                    <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </span>
                )}
              </p>
            </div>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col gap-4 lg:pt-6"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            Let's build something <span className="text-gradient">intelligent</span> together.
          </h3>
          <p className="text-muted leading-relaxed">
            I'm open to full-time AI/ML, data science and LLM engineering roles. The fastest way to reach me is email or LinkedIn.
          </p>
          {[
            { icon: "mail", label: profile.email, href: `mailto:${profile.email}` },
            { icon: "linkedin", label: "linkedin.com/in/kirtikolare", href: profile.linkedin },
            { icon: "github", label: "github.com/KirtiK07", href: profile.github },
            { icon: "download", label: "Download my resume (PDF)", href: profile.resume },
          ].map((c) => (
            <a key={c.label} href={c.href} target={c.href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-panel/80 border border-white/10 px-5 py-4 hover:border-accent/60 transition group">
              <span className="w-11 h-11 rounded-xl bg-accent/15 grid place-items-center text-soft group-hover:bg-accent group-hover:text-white transition"><Icon name={c.icon} /></span>
              <span className="text-white/90 break-all">{c.label}</span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
