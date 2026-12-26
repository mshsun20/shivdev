"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";

const frame = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";
const primary = "inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] bg-acid px-5 text-sm font-bold text-[#181d0c] hover:bg-[#e3ff91]";
function Eyebrow({ number, children }) { return <div className="flex items-center gap-3 font-mono text-sm font-medium uppercase tracking-[0.13em] text-muted"><span className="text-signal">[{number}]</span><span className="h-px w-5 bg-line" />{children}</div>; }
export default function Footer() {
    const pathname = usePathname();
    const [currentDt, setCurrentDt] = React.useState("");

    React.useEffect(() => {
        setTimeout(() => {
            setCurrentDt(String(new Date().getFullYear()));
        }, 0);
    }, []);

    return <footer className="mt-auto border-t border-line">
        {pathname !== "/hire" && <div className={`${frame} flex flex-wrap items-center justify-between gap-6 py-9`}>
            <div>
                <Eyebrow number="03">Get in touch</Eyebrow>
                <h2 className="mt-2 font-display text-[clamp(2rem,4.3vw,4rem)] leading-none font-bold tracking-[-0.07em]">
                    Have a project in mind<span className="text-signal">?</span>
                </h2>
            </div>
            <Link href="/hire" className={primary}>
                <span>Let&apos;s talk <Icon name="out" size={17} /></span>
            </Link>
        </div>}
        <div className="border-t border-line">
            <div className={`${frame} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3`}>
                <Logo />
                <span className="font-mono text-sm text-muted">
                    © {currentDt} {process.env.NEXT_PUBLIC_SITE_NAME || "Mriganka Sekhar Halder"}
                </span>
                <div className="flex flex-wrap gap-x-5">
                    <a href="#top" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-ink">
                        Back to top <span className="rotate-180"><Icon name="down" size={15} /></span>
                    </a>
                </div>
            </div>
        </div>
    </footer>;
}
