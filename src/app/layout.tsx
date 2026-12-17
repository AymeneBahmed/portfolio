import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { MotionConfig } from "motion/react";
import {
  COLOR_THEMES,
  defaultDarkTheme,
  defaultLightTheme,
} from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  fallback: ["Arial"],
});

export const metadata: Metadata = {
  title: "Aymene Bahmed | Full-Stack Web Developer",
  description: "Aymene Bahmed's portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lightThemes = JSON.stringify(
    COLOR_THEMES.filter((theme) => !theme.startsWith("dark")),
  );
  const darkThemes = JSON.stringify(
    COLOR_THEMES.filter((theme) => theme.startsWith("dark")),
  );
  const defaultLightThemeJson = JSON.stringify(defaultLightTheme);
  const defaultDarkThemeJson = JSON.stringify(defaultDarkTheme);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const storedTheme = localStorage.getItem("theme");
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                const allowedLightThemes = ${lightThemes};
                const allowedDarkThemes = ${darkThemes};
                
                if (storedTheme?.startsWith("dark") || ((!storedTheme || storedTheme === "system") && prefersDark)) {
                  if (allowedDarkThemes.includes(storedTheme)) {
                    document.documentElement.setAttribute("data-theme", storedTheme);
                  } else {
                    localStorage.setItem("theme", ${defaultDarkThemeJson});
                    localStorage.setItem("last-used-dark-theme", ${defaultDarkThemeJson});
                  }
                } else {
                  if (allowedLightThemes.includes(storedTheme)) {
                    document.documentElement.setAttribute("data-theme", storedTheme)
                  } else {
                    localStorage.setItem("theme", ${defaultLightThemeJson});
                    localStorage.setItem("last-used-light-theme", ${defaultLightThemeJson});
                  }
                }

                // Store default theme for each inactive color scheme if it's not in local storage
                const storedLightTheme = localStorage.getItem("last-used-light-theme");
                const storedDarkTheme = localStorage.getItem("last-used-dark-theme");

                if (!allowedLightThemes.includes(storedLightTheme)) {
                  localStorage.setItem("last-used-light-theme", ${defaultLightThemeJson});
                } 
                if (!allowedDarkThemes.includes(storedDarkTheme)) {
                  localStorage.setItem("last-used-dark-theme", ${defaultDarkThemeJson});
                }
              } catch {}
            `,
          }}
        />
      </head>
      <body className={`${inter.className} min-h-dvh antialiased`}>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <Navbar />
            <main>{children}</main>
            <Footer />
          </MotionConfig>
        </ThemeProvider>
      </body>
    </html>
  );
}
