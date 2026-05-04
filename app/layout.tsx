import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import ThemeProvider from "@/components/ThemeProvider";
import ThemePicker from "@/components/ThemePicker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Git Wrapped — Your Year in Code",
  description: "Visualize your GitHub year. Commits, streaks, languages, and your developer personality.",
  openGraph: {
    title: "Git Wrapped — Your Year in Code",
    description: "Visualize your GitHub year. Commits, streaks, languages, and your developer personality.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Git Wrapped — Your Year in Code",
    description: "Visualize your GitHub year. Commits, streaks, languages, and your developer personality.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Theme fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=VT323&family=Share+Tech+Mono&family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;600;700&family=Playfair+Display:wght@400;700;900&family=Source+Serif+4:wght@400;600;700&family=Archivo+Black&family=Fredoka+One&family=Quicksand:wght@400;600;700&family=Cinzel:wght@400;700&family=Lato:wght@400;700&family=JetBrains+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>
          <ThemeProvider>
            {children}
            <ThemePicker />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
