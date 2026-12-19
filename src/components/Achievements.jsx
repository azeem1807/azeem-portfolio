import { motion } from "framer-motion";
import { Microscope, Code2, Users, Trophy } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { ACHIEVEMENTS } from "../data/portfolioData";

const ICONS = {
  Microscope,
  Code2,
  Users,
  Trophy,
};

const ACCENT_STYLES = {
  indigo: {
    icon: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
    metric: "text-indigo-300 border-indigo-500/25 bg-indigo-500/10",
    glow: "bg-indigo-500/12",
    spotlight: "rgba(99, 102, 241, 0.16)",
  },
  cyan: {
    icon: "bg-cyan-500/15 border-cyan-400/30 text-cyan-300",
    metric: "text-cyan-300 border-cyan-500/25 bg-cyan-500/10",
    glow: "bg-cyan-500/12",
    spotlight: "rgba(6, 182, 212, 0.16)",
  },
  violet: {
    icon: "bg-violet-500/15 border-violet-400/30 text-violet-300",
    metric: "text-violet-300 border-violet-500/25 bg-violet-500/10",
    glow: "bg-violet-500/12",
    spotlight: "rgba(139, 92, 246, 0.16)",
  },
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Leadership"
          title="Milestones &"
          highlight="Community Impact"
          accent="cyan"
          description="Competitive research selection, algorithmic consistency, and hands-on technical leadership across campus developer ecosystems."
        />

        {/* 2x2 Glass Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICONS[item.iconName] || Trophy;
            const style = ACCENT_STYLES[item.accent] || ACCENT_STYLES.indigo;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard
                  spotlightColor={style.spotlight}
                  className="glass-card glass-card-hover h-full rounded-3xl p-6 sm:p-7"
                >
                  <div
                    className={`pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full blur-3xl ${style.glow}`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] ${style.icon}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${style.metric}`}
                    >
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {item.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
