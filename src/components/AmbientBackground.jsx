import { motion } from "framer-motion";

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060A]"
    >
      {/* Subtle architectural dot/grid texture masked toward edges */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.22) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 85% 65% at 50% 22%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 65% at 50% 22%, black 35%, transparent 100%)",
        }}
      />

      {/* Subtle SVG Fractal Noise Texture */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.035] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="obsidian-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#obsidian-noise)" />
      </svg>

      {/* Electric Indigo radial mesh glow (top-left) */}
      <motion.div
        animate={{
          x: [0, 34, -20, 0],
          y: [0, -24, 18, 0],
          scale: [1, 1.07, 0.96, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-44 -left-32 h-[580px] w-[580px] rounded-full opacity-[0.22] blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.6) 0%, rgba(99,102,241,0) 70%)",
        }}
      />

      {/* Vibrant Violet radial mesh glow (top-right) */}
      <motion.div
        animate={{
          x: [0, -32, 22, 0],
          y: [0, 28, -16, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[14%] -right-40 h-[620px] w-[620px] rounded-full opacity-[0.18] blur-[145px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.58) 0%, rgba(139,92,246,0) 70%)",
        }}
      />

      {/* Precision Cyan ambient glow (mid-lower) */}
      <motion.div
        animate={{
          x: [0, 28, -22, 0],
          y: [0, -18, 26, 0],
          scale: [1, 1.06, 0.94, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[10%] left-[18%] h-[480px] w-[480px] rounded-full opacity-[0.14] blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.55) 0%, rgba(6,182,212,0) 70%)",
        }}
      />

      {/* Subtle Indigo anchor glow (bottom-right) */}
      <div
        className="absolute -bottom-48 -right-24 h-[500px] w-[500px] rounded-full opacity-[0.16] blur-[145px]"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.48) 0%, rgba(99,102,241,0) 70%)",
        }}
      />
    </div>
  );
}
