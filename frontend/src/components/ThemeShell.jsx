"use client";
import { useTheme } from "./ThemeProvider";
export default function ThemeShell({ children }) {
  const { theme } = useTheme();
  return <div id="top" data-theme={theme} className="flex min-h-screen flex-col bg-canvas font-sans text-ink">
    {children}
  </div>;
}
