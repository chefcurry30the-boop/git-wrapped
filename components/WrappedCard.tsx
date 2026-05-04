"use client";

import { motion } from "framer-motion";
import { WrappedStats } from "@/lib/stats";

export default function WrappedCard({ stats, username }: { stats: WrappedStats; username: string }) {
  const items = [
    { label: "Commits", value: stats.totalCommits },
    { label: "PRs", value: stats.totalPRs },
    { label: "Reviews", value: stats.totalReviews },
    { label: "Longest Streak", value: `${stats.longestStreak} days` },
    { label: "Top Day", value: stats.mostProductiveDay },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative w-full max-w-md mx-auto overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 text-white shadow-2xl"
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="text-sm uppercase tracking-widest text-purple-300 mb-2">
          Git Wrapped {new Date().getFullYear()}
        </div>

        <div className="text-6xl mb-3">{stats.personalityEmoji}</div>
        <h2 className="text-2xl font-bold mb-1">{stats.personality}</h2>
        <p className="text-sm text-purple-200 mb-6">@{username}</p>

        <div className="grid grid-cols-2 gap-4 w-full mb-6">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="rounded-xl bg-white/10 p-3 backdrop-blur-sm"
            >
              <div className="text-xl font-bold">{item.value}</div>
              <div className="text-xs text-purple-200">{item.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="w-full">
          <div className="text-xs uppercase tracking-wider text-purple-300 mb-2">Top Languages</div>
          <div className="flex flex-wrap justify-center gap-2">
            {stats.topLanguages.map((lang) => (
              <span
                key={lang.name}
                className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-white/10"
                style={{ borderLeft: `3px solid ${lang.color || "#a855f7"}` }}
              >
                {lang.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
