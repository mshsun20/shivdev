"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [{ title: "Home", href: "/" }, { title: "Work", href: "/work" }, { title: "About", href: "/about" }, { title: "Hire", href: "/hire" }];
export default function Nav({ mobile = false, onNavigate = () => {} }) {
  const pathname = usePathname();
  return <nav aria-label={mobile ? "Mobile navigation" : "Main navigation"} className={mobile ? "grid gap-1" : "hidden items-center gap-1 md:flex"}>
    {links.map(({ title, href }) => {
      const active = href === "/" ? pathname === "/" : pathname === href || (href === "/work" && pathname.startsWith("/work/"));
      return <Link key={href} href={href} onClick={onNavigate} aria-current={active ? "page" : undefined}
        className={`inline-flex min-h-11 items-center rounded-[4px] px-4 text-sm font-medium ${active ? "bg-panel text-ink" : "text-muted hover:text-ink"} ${mobile ? "w-full" : ""}`}>{title}</Link>;
    })}
  </nav>;
}
