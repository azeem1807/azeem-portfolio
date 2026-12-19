import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Layout, Database, Wrench, Layers } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { SKILL_CATEGORIES } from "../data/portfolioData";

const CATEGORY_ICONS = {
  all: Layers,
  languages: Code2,
  frontend: Layout,
  backend: Database,
  tools: Wrench,
};

const ACCENT_DOT = {
  indigo: "bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.9)]",
  cyan: "bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.9)]",
  violet: "bg-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.9)]",
};

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filterTabs = [
    { id: "all", label: "All Skills" },
    ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
  ];

  const visibleCategories =
    activeFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeFilter);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="Stack &"
          highlight="CS Fundamentals"
          accent="indigo"
          description="Filter across languages, frontend craftsmanship, backend persistence, and core computer science foundations."
        />

        {/* Interactive Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const Icon = CATEGORY_ICONS[tab.id] || Layers;
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "glass-pill text-slate-300 hover:border-indigo-400/35 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_8px_22px_-6px_rgba(99,102,241,0.55)]"
                  />
                )}
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Categorized Glass Panels */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-5 ${
            activeFilter === "all" ? "md:grid-cols-2" : "md:grid-cols-1"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] || Code2;
              const dotClass = ACCENT_DOT[category.accent] || ACCENT_DOT.indigo;

              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.97, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard className="glass-card glass-card-hover h-full rounded-3xl p-6 sm:p-7">
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="font-heading text-lg font-bold text-white">
                          {category.label}
                        </h3>
                      </div>
                      <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
                        {category.skills.length} items
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {category.skills.map((skill, sIdx) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: sIdx * 0.025 }}
                          whileHover={{ y: -2, scale: 1.03 }}
                          className="glass-pill inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${dotClass}`}
                          />
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
