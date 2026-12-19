import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  Send,
  Github,
  Linkedin,
  Code2,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { PROFILE } from "../data/portfolioData";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      const input = document.createElement("input");
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.message.trim()
    ) {
      return;
    }
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formState.name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `${formState.message}\n\nFrom: ${formState.name} (${formState.email})`
  )}`;

  return (
    <section id="contact" className="relative pt-20 pb-12 sm:pt-28 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something"
          highlight="Remarkable"
          accent="indigo"
          description="Open to Software Development Engineer, Full-Stack (MERN), and UI/UX Design opportunities. Reach out directly or send a message below."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard
            spotlightColor="rgba(99, 102, 241, 0.14)"
            radius={500}
            className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-indigo-500/12 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Direct Contact Info */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-white">
                    Direct Channels
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Prefer direct outreach? Copy my email in one click, or
                    connect via GitHub, LinkedIn, and LeetCode.
                  </p>

                  <div className="mt-6 space-y-3.5">
                    {/* One-click Email Copy Card */}
                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.025] border border-white/[0.08] p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                          <Mail className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Email
                          </p>
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="block truncate text-sm font-medium text-white hover:text-cyan-300 transition-colors"
                          >
                            {PROFILE.email}
                          </a>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="glass-pill inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-[11px] font-medium text-slate-200 hover:border-indigo-400/40 hover:text-cyan-300 transition-colors cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-cyan-400" />
                            <span className="text-cyan-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] px-4 py-3.5 font-mono text-[11px] text-slate-400">
                      <MapPin className="h-4 w-4 text-indigo-400 shrink-0" />
                      <span>
                        Based in {PROFILE.location} · Available for Remote &amp;
                        On-site Roles
                      </span>
                    </div>
                  </div>
                </div>

                {/* Social Icons */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/[0.08]">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white transition-colors"
                  >
                    <Github className="h-3.5 w-3.5 text-indigo-400" />
                    GitHub
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white transition-colors"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-cyan-400" />
                    LinkedIn
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                  <a
                    href={PROFILE.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white transition-colors"
                  >
                    <Code2 className="h-3.5 w-3.5 text-violet-400" />
                    LeetCode
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </div>
              </div>

              {/* Right Interactive Message Form */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-white/[0.025] border border-white/[0.08] p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-10 text-center"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/20 border border-indigo-400/40 text-cyan-300 shadow-[0_0_30px_rgba(99,102,241,0.35)]">
                        <Check className="h-7 w-7" />
                      </div>
                      <h4 className="mt-4 font-heading text-xl font-bold text-white">
                        Message Ready to Send!
                      </h4>
                      <p className="mt-2 max-w-md text-sm text-slate-300">
                        Thanks,{" "}
                        <span className="font-semibold text-cyan-300">
                          {formState.name}
                        </span>
                        . Your message has been prepared. Click below to
                        dispatch via your email client or compose another note.
                      </p>
                      <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-5 py-2.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] hover:brightness-110"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Open in Mail App
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setFormState({ name: "", email: "", message: "" });
                          }}
                          className="glass-pill rounded-xl px-4 py-2.5 text-xs font-medium text-slate-200 hover:bg-white/[0.08] cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-slate-300 mb-1.5"
                          >
                            Your Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) =>
                              setFormState((prev) => ({
                                ...prev,
                                name: e.target.value,
                              }))
                            }
                            placeholder="Jane Doe"
                            className="w-full rounded-xl bg-[#05060A]/80 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-slate-300 mb-1.5"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={formState.email}
                            onChange={(e) =>
                              setFormState((prev) => ({
                                ...prev,
                                email: e.target.value,
                              }))
                            }
                            placeholder="jane@company.com"
                            className="w-full rounded-xl bg-[#05060A]/80 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block font-mono text-[11px] font-medium uppercase tracking-wider text-slate-300 mb-1.5"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          value={formState.message}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              message: e.target.value,
                            }))
                          }
                          placeholder="Tell me about the role, project, or collaboration idea..."
                          className="w-full resize-none rounded-xl bg-[#05060A]/80 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35),0_10px_28px_-8px_rgba(99,102,241,0.55)] transition-all hover:brightness-110 active:scale-[0.99] cursor-pointer"
                      >
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Footer */}
        <footer className="mt-14 border-t border-white/[0.08] pt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-slate-300 font-medium">{PROFILE.name}</span>.
            Crafted with React, Tailwind CSS &amp; Framer Motion.
          </p>
          <div className="flex items-center gap-5 font-mono text-[11px]">
            <a href="#hero" className="hover:text-cyan-300 transition-colors">
              Top
            </a>
            <a
              href="#projects"
              className="hover:text-cyan-300 transition-colors"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="hover:text-cyan-300 transition-colors"
            >
              Experience
            </a>
            <a href="#skills" className="hover:text-cyan-300 transition-colors">
              Skills
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
