"use client";
import React from "react";
import Link from "next/link";
import Availability from "../Availability";
import Sculpture from "../Sculpture";
import Eyebrow from "../Eyebrow";
import ProjectGrid from "../ProjectGrid";
import Icon from "../Icon";
import { projects } from "@/data/projects";

const frame = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";
const primary = "inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] bg-acid px-5 text-sm font-bold text-[#181d0c] hover:bg-[#e3ff91]";
const secondary = "inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] border border-line px-5 text-sm font-semibold text-ink hover:bg-panel";

const HomePage = () => {
  return <>
    <section className={`${frame} grid items-center gap-9 pt-10 pb-12 md:grid-cols-[1.05fr_1fr] md:gap-8 lg:gap-12 lg:pt-15 lg:pb-13.5`}>
      <div><Availability/><h1 className="mt-6 font-display text-[clamp(3.2rem,8.25vw,8rem)] leading-[0.9] font-bold tracking-[-0.085em]">Full Stack<br/>Developer<span className="text-signal">.</span></h1>
        <p className="mt-6 max-w-108.75 text-base leading-[1.75] text-muted sm:text-lg">Hey, I&apos;m <strong className="font-semibold text-ink">Mriganka Sekhar Halder.</strong> I build thoughtful web experiences, from the first line of code to the final pixel.</p>
        <div className="mt-7 flex flex-wrap gap-3"><Link href="/work" className={primary}>Explore my work <Icon name="out" size={17}/></Link><Link href="/hire" className={secondary}>Hire me <Icon name="right" size={17}/></Link></div>
      </div><Sculpture/>
    </section>
    <div className="border-y border-line"><div className={`${frame} flex flex-wrap items-center gap-x-8 gap-y-4 py-4 lg:gap-x-10`}>
      <span className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-signal"><Icon name="layers" size={16}/> TECH STACK</span>
      {["React","Next.js","TypeScript","Node.js","MongoDB","Docker"].map(tech=><span key={tech} className="flex items-center gap-2.5 font-mono text-sm text-muted"><span className="text-signal" aria-hidden="true">✦</span>{tech}</span>)}
    </div></div>
    <section className={`${frame} pt-11 pb-16 lg:pt-13 lg:pb-22`}><Eyebrow number="01">Portfolio</Eyebrow>
      <div className="mt-2 mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h2 className="font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-none font-bold tracking-[-0.075em]">
          Selected work<span className="text-signal">.</span>
        </h2>
        <Link href="/work" className="inline-flex min-h-11 items-center gap-2 font-mono text-sm font-medium text-signal hover:underline">
          View all projects <Icon name="out" size={16}/>
        </Link>
      </div>
      <ProjectGrid items={projects} allProjects={projects}/>
    </section>
  </>;
}

export default React.memo(HomePage);