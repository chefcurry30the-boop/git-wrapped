"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { themes, Theme } from "@/lib/themes";
import { useTheme } from "./ThemeProvider";

export default function ThemePicker() {
  const { theme: activeTheme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating trigger button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 font-bold text-sm"
        style={{
          fontFamily: activeTheme.fonts.display,
          background: activeTheme.colors.surface,
          color: activeTheme.colors.accent,
          border: `2px solid ${activeTheme.colors.accent}40`,
          borderRadius: activeTheme.borderRadius === "0px" ? "0px" : "16px",
          boxShadow: activeTheme.shadows.button,
          backdropFilter: activeTheme.effects.glass ? "blur(12px)" : "none",
        }}
      >
        <span className="text-lg">{activeTheme.emoji}</span>
        <span>{activeTheme.name}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ▼
        </motion.span>
      </motion.button>

      {/* Theme picker modal/panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 60, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed bottom-24 right-6 z-50 w-80 max-h-[70vh] overflow-y-auto p-5"
              style={{
                background: activeTheme.colors.surface,
                border: `2px solid ${activeTheme.colors.border}`,
                borderRadius: activeTheme.borderRadius === "0px" ? "0px" : "20px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
              }}
            >
              <h3
                className="text-lg font-bold mb-1"
                style={{
                  fontFamily: activeTheme.fonts.display,
                  color: activeTheme.colors.text,
                }}
              >
                Choose Your Vibe
              </h3>
              <p
                className="text-xs mb-4"
                style={{ color: activeTheme.colors.textMuted }}
              >
                Pick a visual identity for your Git Wrapped
              </p>

              <div className="flex flex-col gap-3">
                {themes.map((t) => (
                  <ThemePreviewCard
                    key={t.id}
                    theme={t}
                    isActive={t.id === activeTheme.id}
                    onClick={() => {
                      setTheme(t);
                      setIsOpen(false);
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function ThemePreviewCard({
  theme,
  isActive,
  onClick,
}: {
  theme: Theme;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02, x: -4 }}
      whileTap={{ scale: 0.98 }}
      className="relative w-full text-left overflow-hidden"
      style={{
        background: theme.colors.cardBg,
        border: `2px solid ${isActive ? theme.colors.accent : theme.colors.border}`,
        borderRadius: theme.borderRadius === "0px" ? "0px" : "12px",
        padding: "12px 16px",
        transition: "border-color 0.2s",
      }}
    >
      {/* Mini preview strip */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 flex items-center justify-center text-xl"
          style={{
            background: theme.colors.bg,
            border: `2px solid ${theme.colors.accent}40`,
            borderRadius: theme.borderRadius === "0px" ? "0px" : "8px",
          }}
        >
          {theme.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div
            className="text-sm font-bold truncate"
            style={{
              fontFamily: theme.fonts.display,
              color: theme.colors.text,
            }}
          >
            {theme.name}
          </div>
          <div
            className="text-xs truncate"
            style={{ color: theme.colors.textMuted }}
          >
            {theme.description}
          </div>
        </div>
        {isActive && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-6 h-6 flex items-center justify-center"
            style={{
              background: theme.colors.accent,
              color: theme.colors.bg,
              borderRadius: "50%",
            }}
          >
            ✓
          </motion.div>
        )}
      </div>

      {/* Color strip preview */}
      <div className="flex gap-1 mt-2">
        {[theme.colors.accent, theme.colors.accent2, theme.colors.text, theme.colors.textMuted].map(
          (color, i) => (
            <div
              key={i}
              className="h-1.5 flex-1 rounded-full"
              style={{ background: color }}
            />
          )
        )}
      </div>
    </motion.button>
  );
}
