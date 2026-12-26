"use client";
import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import Nav from "./Nav";
import Icon from "./Icon";
import { useTheme } from "./ThemeProvider";
const frame = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";
const primary = "inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] bg-acid px-5 text-sm font-bold text-[#181d0c] hover:bg-[#e3ff91]";
export default function Header() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  return <header className="border-b border-line">
    <div className={`${frame} flex min-h-19 items-center justify-between gap-3`}>
      <Logo /><Nav />
      <div className="flex items-center gap-2.5">
        <button type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} className="grid size-11 cursor-pointer place-items-center rounded-[5px] border border-line text-ink hover:bg-panel"><Icon name={theme === "dark" ? "sun" : "moon"} /></button>
        <Link href="/hire" className={`${primary} hidden min-h-11 sm:inline-flex`}>Let&apos;s talk <Icon name="out" size={16} /></Link>
        <button type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" className="grid size-11 cursor-pointer place-items-center rounded-[5px] border border-line md:hidden"><Icon name={open ? "close" : "menu"} /></button>
      </div>
    </div>
    {open && <div id="mobile-navigation" className={`${frame} pb-4 md:hidden`}><Nav mobile onNavigate={() => setOpen(false)} /></div>}
  </header>;
}
