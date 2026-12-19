import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  accent = "indigo",
}) {
  const accentColors = {
    indigo: "text-indigo-300 border-indigo-500/25 bg-indigo-500/10",
    violet: "text-violet-300 border-violet-500/25 bg-violet-500/10",
    cyan: "text-cyan-300 border-cyan-500/25 bg-cyan-500/10",
  };

  const dotColors = {
    indigo: "bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.9)]",
    violet: "bg-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.9)]",
    cyan: "bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.9)]",
  };

  const gradientText = {
    indigo: "from-indigo-400 via-violet-400 to-cyan-400",
    violet: "from-violet-300 via-indigo-400 to-cyan-400",
    cyan: "from-cyan-300 via-indigo-400 to-violet-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 sm:mb-12"
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase backdrop-blur-md ${
            accentColors[accent] || accentColors.indigo
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              dotColors[accent] || dotColors.indigo
            }`}
          />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
        {title}{" "}
        {highlight && (
          <span
            className={`bg-gradient-to-r ${
              gradientText[accent] || gradientText.indigo
            } bg-clip-text text-transparent`}
          >
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
