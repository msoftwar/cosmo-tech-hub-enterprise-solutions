import { motion } from "framer-motion";
import { Shield, Zap, TrendingUp } from "lucide-react";

const codeLines = [
  { text: "$ cosmo deploy --env production", color: "text-brand-cyan" },
  { text: "✓ Build verified", color: "text-white/50" },
  { text: "✓ Security scan passed", color: "text-white/50" },
  { text: "✓ Tests: 248 passed", color: "text-white/50" },
  { text: "→ Live at cosmotechhub.com", color: "text-brand-cyan" },
];

const floatingBadges = [
  {
    icon: Shield,
    label: "Enterprise-Grade Security",
    className: "-top-5 -right-4 lg:-right-14",
    duration: 5,
  },
  {
    icon: Zap,
    label: "Performance Optimized",
    className: "-bottom-6 -left-4 lg:-left-16",
    duration: 6,
  },
  {
    icon: TrendingUp,
    label: "Agile Delivery",
    className: "top-1/2 -right-8 lg:-right-24",
    duration: 7,
  },
];

export function HeroVisual() {
  return (
    <div className="relative w-full h-full min-h-[420px] lg:min-h-[520px] flex items-center justify-center">
      {/* Ambient glow */}
      <motion.div
        className="absolute w-72 h-72 lg:w-96 lg:h-96 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--brand-cyan) / 0.18) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Background grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--brand-cyan))" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      {/* Main console panel */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-2xl"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10 bg-white/[0.03] rounded-t-2xl">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
          <span className="ml-3 text-[11px] font-mono text-white/40">
            deploy — cosmotechhub.com
          </span>
        </div>

        {/* Terminal body */}
        <div className="p-6 font-mono text-[13px] leading-7">
          {codeLines.map((line, i) => (
            <motion.p
              key={line.text}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.22, duration: 0.5 }}
              className={line.color}
            >
              {line.text}
            </motion.p>
          ))}
          <motion.span
            className="inline-block w-2 h-4 mt-1 bg-brand-cyan align-middle"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Floating credential badges */}
      {floatingBadges.map((badge, i) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3 + i * 0.2, duration: 0.6 }}
          className={`absolute z-20 hidden sm:block ${badge.className}`}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: badge.duration, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-white/10 bg-white/[0.07] backdrop-blur-md shadow-xl"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center shrink-0">
              <badge.icon className="h-4 w-4 text-white" />
            </div>
            <span className="text-xs font-medium text-white/85 whitespace-nowrap">
              {badge.label}
            </span>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
