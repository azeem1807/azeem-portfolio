import { motion } from "framer-motion";
import { GraduationCap, MapPin, Sparkles, Terminal, Award } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { BENTO_STATS, EDUCATION } from "../data/portfolioData";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function BentoAbout() {
  const accentStyles = {
    indigo: {
      value: "text-indigo-300",
      badge: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
      glow: "from-indigo-500/15 to-transparent",
      spotlight: "rgba(99, 102, 241, 0.16)",
    },
    cyan: {
      value: "text-cyan-300",
      badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/25",
      glow: "from-cyan-500/15 to-transparent",
      spotlight: "rgba(6, 182, 212, 0.16)",
    },
    violet: {
      value: "text-violet-300",
      badge: "bg-violet-500/10 text-violet-300 border-violet-500/25",
      glow: "from-violet-500/15 to-transparent",
      spotlight: "rgba(139, 92, 246, 0.16)",
    },
  };

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About & Education"
          title="Engineering Meets"
          highlight="Human Empathy"
          accent="indigo"
          description="Blending full-stack MERN architecture with Human-Computer Interaction (HCI) research to build software that is fast, resilient, and effortless to use."
        />

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Bio Card (Spans 7 cols on desktop) */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="md:col-span-7"
          >
            <SpotlightCard className="glass-card glass-card-hover h-full rounded-3xl p-6 sm:p-8">
              <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-indigo-500/12 blur-3xl" />

              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-300">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span>Developer Profile</span>
              </div>

              <h3 className="mt-4 font-heading text-2xl font-bold text-white sm:text-[1.65rem]">
                Crafting resilient full-stack systems with intuitive UX craft.
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                I&apos;m{" "}
                <span className="font-semibold text-white">
                  Mohammad Abdul Azeem
                </span>
                , an Information Technology undergraduate at Gayatri Vidya
                Parishad College of Engineering in Visakhapatnam. My work bridges
                the gap between clean backend engineering (Node.js, Express,
                MongoDB, JWT security) and human-centered interface design shaped
                by HCI research at IIIT Kottayam.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "MERN Stack Architecture",
                  "Human-Computer Interaction",
                  "300+ DSA Problems",
                  "Figma Design Systems",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Quick Stats Column (Spans 5 cols on desktop) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:col-span-5 md:grid-cols-1">
            {BENTO_STATS.map((stat, idx) => {
              const style = accentStyles[stat.accent] || accentStyles.indigo;
              return (
                <motion.div
                  key={stat.label}
                  custom={idx + 1}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                >
                  <SpotlightCard
                    spotlightColor={style.spotlight}
                    radius={280}
                    className="glass-card glass-card-hover rounded-2xl px-6 py-5"
                  >
                    <div
                      className={`pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l ${style.glow} opacity-60`}
                    />
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span
                            className={`font-heading text-2xl font-bold sm:text-3xl ${style.value}`}
                          >
                            {stat.value}
                          </span>
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            {stat.suffix}
                          </span>
                        </div>
                        <p className="mt-1 text-xs sm:text-sm text-slate-300 font-medium">
                          {stat.label}
                        </p>
                      </div>
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${style.badge}`}
                      >
                        {idx === 0 ? (
                          <GraduationCap className="h-4 w-4" />
                        ) : idx === 1 ? (
                          <Sparkles className="h-4 w-4" />
                        ) : (
                          <Award className="h-4 w-4" />
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>

          {/* Education Cards */}
          {EDUCATION.map((edu, idx) => {
            const style = accentStyles[edu.accent] || accentStyles.indigo;
            return (
              <motion.div
                key={edu.institution}
                custom={idx + 4}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className={idx === 0 ? "md:col-span-7" : "md:col-span-5"}
              >
                <SpotlightCard
                  spotlightColor={style.spotlight}
                  className="glass-card glass-card-hover h-full rounded-3xl p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${style.badge}`}
                    >
                      <GraduationCap className="h-3.5 w-3.5" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                      {edu.location}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-bold text-white sm:text-xl">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300 italic">
                    {edu.degree}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      {edu.metricLabel}
                    </span>
                    <span
                      className={`font-heading text-lg font-bold ${style.value}`}
                    >
                      {edu.metricValue}
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
