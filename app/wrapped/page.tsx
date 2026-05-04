"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import ThemedWrappedCard from "@/components/ThemedWrappedCard";
import { WrappedStats } from "@/lib/stats";
import { useTheme } from "@/components/ThemeProvider";
import { Theme } from "@/lib/themes";
import { ReactNode } from "react";

function ActionButton({
  theme,
  onClick,
  accent = false,
  children,
}: {
  theme: Theme;
  onClick: () => void;
  accent?: boolean;
  children: ReactNode;
}) {
  const isBrutalist = theme.id === "brutalist";

  return (
    <motion.button
      whileHover={
        isBrutalist
          ? { x: accent ? 4 : 0, y: accent ? 4 : 0, boxShadow: "0px 0px 0px #000000" }
          : { scale: 1.06, y: -2 }
      }
      whileTap={
        isBrutalist
          ? { x: accent ? 4 : 0, y: accent ? 4 : 0, boxShadow: "0px 0px 0px #000000", scale: 0.97 }
          : { scale: 0.94 }
      }
      transition={
        isBrutalist
          ? { type: "spring", stiffness: 400, damping: 20 }
          : { type: "spring", stiffness: 300, damping: 15 }
      }
      onClick={onClick}
      className="px-6 py-3 text-sm font-bold cursor-pointer"
      style={{
        fontFamily: theme.fonts.display,
        background: accent ? theme.colors.accent : theme.colors.surface,
        color: accent ? theme.colors.bg : theme.colors.textMuted,
        border: isBrutalist
          ? accent
            ? `3px solid ${theme.colors.text}`
            : `3px solid ${theme.colors.text}`
          : `2px solid ${theme.colors.border}`,
        borderRadius: theme.borderRadius === "0px" ? "0px" : "14px",
        boxShadow: isBrutalist ? (accent ? "6px 6px 0px #000000" : "4px 4px 0px #000000") : theme.shadows.button,
      }}
    >
      {children}
    </motion.button>
  );
}

export default function WrappedPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { theme } = useTheme();
  const [stats, setStats] = useState<WrappedStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/");
      return;
    }
    if (status === "authenticated") {
      fetch("/api/wrapped")
        .then((res) => {
          if (!res.ok) {
            return res.json().then((d) => Promise.reject(d.error || res.statusText));
          }
          return res.json();
        })
        .then((data) => {
          if (data.error) {
            setError(data.error);
          } else {
            setStats(data);
          }
          setLoading(false);
        })
        .catch((err) => {
          setError(typeof err === "string" ? err : err.message);
          setLoading(false);
        });
    }
  }, [status, router]);

  if (status === "loading" || (status === "authenticated" && loading)) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 mb-4"
          style={{
            border: `3px solid ${theme.colors.border}`,
            borderTopColor: theme.colors.accent,
            borderRadius: "50%",
          }}
        />
        <p
          className="text-sm font-bold uppercase tracking-[0.2em]"
          style={{
            fontFamily: theme.fonts.mono,
            color: theme.colors.textMuted,
          }}
        >
          Loading your year in code...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen gap-6 px-4">
        <div
          className="text-6xl mb-2"
          style={{ filter: theme.effects.glow ? `drop-shadow(0 0 20px ${theme.colors.accent}40)` : "none" }}
        >
          ⚠️
        </div>
        <p
          className="text-lg font-bold mb-2"
          style={{
            fontFamily: theme.fonts.display,
            color: theme.colors.text,
          }}
        >
          Something went wrong
        </p>
        <p
          className="text-sm max-w-md text-center mb-4"
          style={{
            fontFamily: theme.fonts.body,
            color: theme.colors.textMuted,
          }}
        >
          {error}
        </p>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="px-6 py-2 text-sm font-bold"
          style={{
            fontFamily: theme.fonts.display,
            background: theme.colors.surface,
            color: theme.colors.accent,
            border: `2px solid ${theme.colors.accent}40`,
            borderRadius: theme.borderRadius === "0px" ? "0px" : "12px",
          }}
        >
          Sign Out
        </button>
      </main>
    );
  }

  if (!stats) {
    return null;
  }

  const shareUrl = `${window.location.origin}/api/og?user=${session?.user?.login}`;

  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen gap-8 px-4 py-12">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, ${theme.colors.accent}60 0%, transparent 70%)`,
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-6"
        >
          <span
            className="text-xs font-bold uppercase tracking-[0.3em] px-3 py-1"
            style={{
              fontFamily: theme.fonts.mono,
              color: theme.colors.accent,
              border: `1px solid ${theme.colors.accent}30`,
              background: `${theme.colors.accent}08`,
            }}
          >
            {new Date().getFullYear()} Wrapped
          </span>
        </motion.div>

        <ThemedWrappedCard
          stats={stats}
          username={session?.user?.login as string}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex gap-3 mt-8 justify-center"
        >
          <ActionButton
            theme={theme}
            onClick={() => {
              navigator.clipboard.writeText(shareUrl);
              alert("Share URL copied!");
            }}
            accent
          >
            📋 Copy Share URL
          </ActionButton>

          <ActionButton
            theme={theme}
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            Sign Out
          </ActionButton>
        </motion.div>
      </div>
    </main>
  );
}
