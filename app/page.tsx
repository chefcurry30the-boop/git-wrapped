"use client";

import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import SignInButton from "@/components/SignInButton";
import { useTheme } from "@/components/ThemeProvider";

export default function Home() {
  const { data: session } = useSession();
  const { theme } = useTheme();

  if (session) {
    redirect("/wrapped");
  }

  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen gap-8 px-4 text-center overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, ${theme.colors.accent}40 0%, transparent 50%), radial-gradient(circle at 80% 20%, ${theme.colors.accent2}30 0%, transparent 40%)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-[0.4em] px-4 py-2 mb-6"
            style={{
              fontFamily: theme.fonts.mono,
              color: theme.colors.accent,
              border: `1px solid ${theme.colors.accent}40`,
              background: `${theme.colors.accent}08`,
            }}
          >
            {new Date().getFullYear()} Developer Retrospective
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl font-black mb-6 leading-[0.9]"
          style={{
            fontFamily: theme.fonts.display,
            color: theme.colors.text,
            textShadow: theme.effects.glow ? `0 0 40px ${theme.colors.accent}30` : "none",
          }}
        >
          Git
          <br />
          <span style={{ color: theme.colors.accent }}>Wrapped</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl mb-10 max-w-md mx-auto leading-relaxed"
          style={{
            fontFamily: theme.fonts.body,
            color: theme.colors.textMuted,
          }}
        >
          Your year in code. Visualized, animated, and ready to share with the world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <SignInButton />
        </motion.div>

        {/* Theme hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 text-xs"
          style={{
            fontFamily: theme.fonts.mono,
            color: theme.colors.textMuted,
          }}
        >
          🎨 Use the theme picker in the bottom-right to customize your vibe
        </motion.p>
      </div>

      {/* Floating decorations */}
      <FloatingDecorations />
    </main>
  );
}

function FloatingDecorations() {
  const { theme } = useTheme();
  const decorations = [
    { icon: "⚡", x: "10%", y: "20%", delay: 0 },
    { icon: "🔥", x: "85%", y: "15%", delay: 0.5 },
    { icon: "💻", x: "15%", y: "75%", delay: 1 },
    { icon: "⭐", x: "80%", y: "80%", delay: 1.5 },
    { icon: "🚀", x: "50%", y: "10%", delay: 2 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {decorations.map((d, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl opacity-20"
          style={{ left: d.x, top: d.y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: d.delay,
            ease: "easeInOut",
          }}
        >
          {d.icon}
        </motion.div>
      ))}
    </div>
  );
}
