"use client";

import { motion } from "framer-motion";
import { WrappedStats } from "@/lib/stats";
import { useTheme } from "./ThemeProvider";

export default function ThemedWrappedCard({
  stats,
  username,
}: {
  stats: WrappedStats;
  username: string;
}) {
  const { theme } = useTheme();

  const items = [
    { label: "Commits", value: stats.totalCommits },
    { label: "PRs", value: stats.totalPRs },
    { label: "Reviews", value: stats.totalReviews },
    { label: "Longest Streak", value: `${stats.longestStreak} days` },
    { label: "Top Day", value: stats.mostProductiveDay },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-lg mx-auto overflow-hidden"
      style={{
        background: theme.colors.cardBg,
        border: `2px solid ${theme.colors.border}`,
        borderRadius: theme.borderRadius === "0px" ? "0px" : "20px",
        boxShadow: theme.shadows.card,
        backdropFilter: theme.effects.glass ? "blur(20px)" : "none",
        padding: theme.id === "brutalist" ? "24px" : "32px",
      }}
    >
      {/* Decorative overlays per theme */}
      {theme.effects.scanlines && <ScanlinesOverlay />}
      {theme.decorations.starField && <StarFieldOverlay />}
      {theme.decorations.gridPattern && <GridOverlay />}
      {theme.decorations.dotPattern && <DotOverlay />}
      {theme.decorations.noiseOpacity > 0 && <NoiseOverlay opacity={theme.decorations.noiseOpacity} />}

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Year badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xs font-bold uppercase tracking-[0.3em] mb-3 px-3 py-1"
          style={{
            fontFamily: theme.fonts.mono,
            color: theme.colors.accent,
            border: `1px solid ${theme.colors.accent}40`,
            background: `${theme.colors.accent}10`,
          }}
        >
          Git Wrapped {new Date().getFullYear()}
        </motion.div>

        {/* Personality emoji */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="text-7xl mb-3"
          style={{ filter: theme.effects.glow ? `drop-shadow(0 0 20px ${theme.colors.accent}60)` : "none" }}
        >
          {stats.personalityEmoji}
        </motion.div>

        {/* Personality name */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl font-bold mb-1 leading-tight"
          style={{
            fontFamily: theme.fonts.display,
            color: theme.colors.text,
          }}
        >
          {stats.personality}
        </motion.h2>

        {/* Username */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm font-bold mb-8"
          style={{
            fontFamily: theme.fonts.mono,
            color: theme.colors.textMuted,
          }}
        >
          @{username}
        </motion.p>

        {/* Stats grid */}
        <div className={`grid gap-3 w-full mb-6 ${theme.id === "brutalist" ? "grid-cols-1" : "grid-cols-2"}`}>
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="flex flex-col items-center justify-center"
              style={{
                background: `${theme.colors.accent}08`,
                border: `1px solid ${theme.colors.border}`,
                borderRadius: theme.borderRadius === "0px" ? "0px" : "12px",
                padding: "16px 12px",
              }}
            >
              <div
                className="text-2xl font-bold"
                style={{
                  fontFamily: theme.fonts.display,
                  color: theme.colors.accent,
                }}
              >
                {item.value}
              </div>
              <div
                className="text-xs uppercase tracking-wider mt-1"
                style={{
                  fontFamily: theme.fonts.mono,
                  color: theme.colors.textMuted,
                }}
              >
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="w-full"
        >
          <div
            className="text-xs font-bold uppercase tracking-[0.2em] mb-3 text-center"
            style={{
              fontFamily: theme.fonts.mono,
              color: theme.colors.textMuted,
            }}
          >
            Top Languages
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {stats.topLanguages.map((lang, i) => (
              <motion.span
                key={lang.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.06 }}
                className="inline-flex items-center text-xs font-bold"
                style={{
                  fontFamily: theme.fonts.mono,
                  background: `${theme.colors.accent}12`,
                  color: theme.colors.text,
                  border: `2px solid ${lang.color || theme.colors.accent}60`,
                  borderLeft: `4px solid ${lang.color || theme.colors.accent}`,
                  borderRadius: theme.borderRadius === "0px" ? "0px" : "8px",
                  padding: "6px 14px",
                }}
              >
                {lang.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* Theme-specific decorative overlays */

function ScanlinesOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-20"
      style={{
        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)",
      }}
    />
  );
}

function StarFieldOverlay() {
  const stars = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 3,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            background: "#c9a227",
          }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, delay: star.delay }}
        />
      ))}
    </div>
  );
}

function GridOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-0 opacity-10"
      style={{
        backgroundImage: `linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
      }}
    />
  );
}

function DotOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]"
      style={{
        backgroundImage: `radial-gradient(circle, #1a1a1a 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
      }}
    />
  );
}

function NoiseOverlay({ opacity }: { opacity: number }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-30"
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        mixBlendMode: "overlay",
      }}
    />
  );
}
