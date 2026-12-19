import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Code2,
  Mail,
  MapPin,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ onOpenResume }) {
  const heroRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const socialLinks = [
    {
      label: "GitHub",
      href: PROFILE.socials.github,
      icon: Github,
      external: true,
    },
    {
      label: "LinkedIn",
      href: PROFILE.socials.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: "LeetCode",
      href: PROFILE.socials.leetcode,
      icon: Code2,
      external: true,
    },
    {
      label: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
      className="relative flex min-h-[94vh] items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Subtle cursor-following radial spotlight sheen across hero container */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(560px circle at ${cursor.x}px ${cursor.y}px, rgba(99, 102, 241, 0.12), rgba(6, 182, 212, 0.05) 45%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Status Badge with Pulsing Indigo-Cyan Dot */}
            <motion.div variants={itemVariants} className="inline-flex">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-indigo-300 backdrop-blur-md sm:text-xs">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.9)]" />
                </span>
                <span>{PROFILE.badge}</span>
              </div>
            </motion.div>

            {/* Bold Geometric Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-6 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4rem] lg:leading-[1.06]"
            >
              Mohammad Abdul{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Azeem
              </span>
            </motion.h1>

            {/* Crisp Developer Subtitle */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl"
            >
              {PROFILE.subheadline}
            </motion.p>

            {/* Location & Monospace Context Pills */}
            <motion.div
              variants={itemVariants}
              className="mt-5 flex flex-wrap items-center gap-2.5 text-sm text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-200">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300">
                B.Tech IT &apos;28 · GVPCE · IIIT Kottayam HCI Intern
              </span>
            </motion.div>

            {/* Primary & Glass CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35),0_12px_32px_-8px_rgba(99,102,241,0.65),0_4px_20px_-6px_rgba(6,182,212,0.4)] transition-all duration-300 hover:brightness-110 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_16px_42px_-6px_rgba(99,102,241,0.8),0_6px_24px_-4px_rgba(6,182,212,0.55)] active:scale-[0.98] cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-100 cursor-pointer active:scale-[0.98]"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                <span>Download Resume</span>
              </button>
            </motion.div>

            {/* Social Icon Pills */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={item.label}
                    className="glass-pill group inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 transition-all duration-300 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-cyan-400" />
                    <span className="truncate max-w-[220px]">{item.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Column: Premium Glass Developer Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Indigo-Cyan Back-Glow Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.2rem] bg-gradient-to-tr from-indigo-500/30 via-violet-500/20 to-cyan-400/30 opacity-75 blur-2xl"
              />

              {/* Outer Rounded-3xl Glass Bezel */}
              <div className="relative rounded-3xl bg-white/[0.03] border border-white/10 p-2 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_25px_60px_-15px_rgba(0,0,0,0.85)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-[#0B0E17] border border-white/[0.06]">
                  {!imgError ? (
                    <img
                      src="/profile.jpg"
                      alt="Mohammad Abdul Azeem"
                      loading="eager"
                      decoding="async"
                      onError={() => setImgError(true)}
                      className="block h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    /* Graceful Fallback: Stylized AZ Monogram Avatar */
                    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B0E17] via-[#11162B] to-[#091221] p-8 text-center">
                      {/* Subtle interior radial rings */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-40"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 50% 42%, rgba(99,102,241,0.32), rgba(6,182,212,0.12) 45%, transparent 72%)",
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            "radial-gradient(rgba(148,163,184,0.3) 1px, transparent 1px)",
                          backgroundSize: "20px 20px",
                        }}
                      />

                      <div className="relative flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500/20 via-violet-500/15 to-cyan-500/20 border border-indigo-400/35 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),0_0_45px_-8px_rgba(99,102,241,0.55)]">
                        <span className="font-heading text-5xl font-bold tracking-tight">
                          <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
                            AZ
                          </span>
                        </span>
                      </div>

                      <p className="relative mt-6 font-heading text-lg font-bold text-white">
                        Mohammad Abdul Azeem
                      </p>
                      <p className="relative mt-1 font-mono text-xs text-cyan-300/90">
                        MERN Stack · UI/UX · HCI
                      </p>
                    </div>
                  )}

                  {/* Subtle bottom gradient scrim for badge legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05060A]/85 via-[#05060A]/25 to-transparent"
                  />
                </div>
              </div>

              {/* Floating Micro-Glass Badge 1 (Top-Left Corner) */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="glass-card absolute -top-3 -left-2 sm:-left-6 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_12px_30px_-8px_rgba(0,0,0,0.85)]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-500/20 border border-indigo-400/35 text-indigo-300">
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-[11px] font-medium text-slate-100 whitespace-nowrap">
                  B.Tech IT • <span className="text-cyan-300">8.70 CGPA</span>
                </span>
              </motion.div>

              {/* Floating Micro-Glass Badge 2 (Bottom-Right Corner) */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="glass-card absolute -bottom-3 -right-2 sm:-right-6 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_12px_30px_-8px_rgba(0,0,0,0.85)]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-500/20 border border-cyan-400/35 text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-[11px] font-medium text-slate-100 whitespace-nowrap">
                  300+ LeetCode • Full-Stack &amp; UI/UX
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
