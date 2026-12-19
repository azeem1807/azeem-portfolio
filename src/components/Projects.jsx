import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  QrCode,
  Film,
  CalendarDays,
  X,
  CheckCircle2,
  Info,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { PROJECTS } from "../data/portfolioData";

const PROJECT_ICONS = {
  "smart-club": CalendarDays,
  "ai-movie": Film,
  openforge: QrCode,
};

const ACCENT_MAP = {
  indigo: {
    badge: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
    glow: "rgba(99, 102, 241, 0.22)",
    iconBox: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
    pillHover: "hover:border-indigo-400/40 hover:text-indigo-200",
  },
  violet: {
    badge: "bg-violet-500/10 text-violet-300 border-violet-500/25",
    glow: "rgba(139, 92, 246, 0.22)",
    iconBox: "bg-violet-500/15 border-violet-400/30 text-violet-300",
    pillHover: "hover:border-violet-400/40 hover:text-violet-200",
  },
  cyan: {
    badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/25",
    glow: "rgba(6, 182, 212, 0.22)",
    iconBox: "bg-cyan-500/15 border-cyan-400/30 text-cyan-300",
    pillHover: "hover:border-cyan-400/40 hover:text-cyan-200",
  },
};

function ProjectTiltCard({ project, index, onInspect }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(mouseY, [0, 1], [6, -6]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [0, 1], [-6, 6]),
    springConfig
  );

  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
    setSpotlight({ x: x * 100, y: y * 100, active: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  const Icon = PROJECT_ICONS[project.id] || Layers;
  const theme = ACCENT_MAP[project.accent] || ACCENT_MAP.indigo;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="glass-card glass-card-hover group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7"
      >
        {/* Dynamic Cursor Radial Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spotlight.x}% ${spotlight.y}%, ${theme.glow}, transparent 70%)`,
          }}
        />

        <div className="relative z-10">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-3">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-2xl border shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18)] ${theme.iconBox}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wide ${theme.badge}`}
            >
              <Sparkles className="h-3 w-3" />
              {project.category}
            </span>
          </div>

          {/* Title & Subtitle */}
          <h3 className="mt-5 font-heading text-xl font-bold leading-snug text-white transition-colors group-hover:text-indigo-200">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-[11px] font-medium text-slate-400">
            {project.subtitle}
          </p>

          {/* Description */}
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {project.description}
          </p>

          {/* Key Metric Chips */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="rounded-lg bg-white/[0.035] border border-white/[0.09] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200"
              >
                {metric}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Tech Pills & Action Links */}
        <div className="relative z-10 mt-6 border-t border-white/[0.08] pt-5">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className={`rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-200 transition-colors ${theme.pillHover}`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-4 py-2.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_8px_22px_-6px_rgba(99,102,241,0.55)] transition-all hover:brightness-110"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Source Code</span>
            </a>
            <button
              type="button"
              onClick={() => onInspect(project)}
              aria-label={`View details for ${project.title}`}
              title="Project details"
              className="glass-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-300 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-cyan-300 cursor-pointer"
            >
              <Info className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Architectures Built for"
          highlight="Real Scale"
          accent="violet"
          description="Production-grade full-stack applications combining secure REST APIs, intelligent recommendation pipelines, and precision-crafted interfaces."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <ProjectTiltCard
              key={project.id}
              project={project}
              index={idx}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Project Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative w-full max-w-lg rounded-3xl bg-[#0B0E17]/95 p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project overview"
              className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-300">
              {selectedProject.category}
            </span>

            <h3
              id="project-modal-title"
              className="mt-4 font-heading text-2xl font-bold text-white"
            >
              {selectedProject.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {selectedProject.subtitle}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selectedProject.description}
            </p>

            <div className="mt-5 space-y-2 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Key Highlights
              </p>
              {selectedProject.metrics.map((m) => (
                <div
                  key={m}
                  className="flex items-center gap-2 text-sm text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>{m}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] text-indigo-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <a
                href={selectedProject.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
              >
                <Github className="h-4 w-4" />
                View Repository on GitHub
              </a>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-5 py-2.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] hover:brightness-110"
              >
                <ExternalLink className="h-4 w-4" />
                Visit Live App
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
