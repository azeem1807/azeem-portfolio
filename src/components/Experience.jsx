import { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  Accessibility,
  Figma,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { EXPERIENCE } from "../data/portfolioData";

export default function Experience() {
  const [activeHighlight, setActiveHighlight] = useState(0);

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Research &"
          highlight="Product Impact"
          accent="cyan"
          description="Applying Human-Computer Interaction principles and Figma prototyping systems to build accessible, user-centered digital platforms."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Glowing Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 sm:left-4 w-px bg-gradient-to-b from-indigo-400 via-violet-500/60 to-cyan-400/20"
          />

          {EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={exp.organization}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Timeline Node Dot */}
              <div
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[30px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-[#05060A] border-2 border-indigo-400 shadow-[0_0_16px_rgba(99,102,241,0.9)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              </div>

              {/* Glass Experience Card */}
              <SpotlightCard
                spotlightColor="rgba(99, 102, 241, 0.14)"
                radius={480}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 lg:p-10"
              >
                <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-500/12 blur-3xl" />

                {/* Top Meta Row */}
                <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-300">
                        <Briefcase className="h-3.5 w-3.5 text-indigo-400" />
                        {exp.organization}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        {exp.projectTag}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-xl font-bold text-white sm:text-2xl">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0 text-xs sm:text-sm text-slate-300">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 px-3 py-1.5 font-mono text-xs font-medium text-indigo-200">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 px-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Interactive Highlights List + CareVoice+ Focus Callout */}
                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-2.5 lg:col-span-8">
                    {exp.highlights.map((item, hIdx) => {
                      const isSelected = activeHighlight === hIdx;
                      return (
                        <button
                          key={item}
                          type="button"
                          onMouseEnter={() => setActiveHighlight(hIdx)}
                          onClick={() => setActiveHighlight(hIdx)}
                          className={`w-full text-left flex items-start gap-3.5 rounded-2xl p-3.5 transition-all duration-300 cursor-pointer border ${
                            isSelected
                              ? "bg-indigo-500/[0.08] border-indigo-400/35 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
                              : "bg-transparent border-transparent hover:bg-white/[0.02] hover:border-white/10"
                          }`}
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 transition-colors ${
                              isSelected ? "text-cyan-400" : "text-indigo-400/70"
                            }`}
                          />
                          <span className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                            {item}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* CareVoice+ Spotlight Panel */}
                  <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-white/[0.025] border border-white/[0.08] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                          Key Deliverable
                        </span>
                        <Accessibility className="h-4 w-4 text-indigo-400" />
                      </div>
                      <h4 className="mt-2 font-heading text-lg font-bold text-white">
                        CareVoice+
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        Elderly assistance platform built around
                        accessibility-first HCI metrics, cognitive load
                        reduction, and streamlined voice-assisted workflows.
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                      <span className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-200">
                        <Figma className="h-3 w-3 text-cyan-400" />
                        Figma Prototyping
                      </span>
                      <span className="rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-200">
                        HCI Accessibility
                      </span>
                      <span className="rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-200">
                        User Flows
                      </span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
