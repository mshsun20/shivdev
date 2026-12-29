"use client";
import React from "react";
import Link from "next/link";
import PageIntro from "../PageIntro";
import Eyebrow from "../Eyebrow";
import Sculpture from "../Sculpture";
import { skills } from "@/data/projects";

const secondary = "inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] border border-line px-5 text-sm font-semibold text-ink";

const AboutPage = () => {
  return <section className="mx-auto w-full max-w-360 px-5 py-12 sm:px-10 lg:px-16 lg:py-18">
    <PageIntro number="02" label="About" title="Behind the code">I&apos;m Mriganka Sekhar Halder, a full stack developer who cares as much about how a product feels as how it works.</PageIntro>
    <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
      <div className="rounded-[7px] border border-line bg-panel p-6 sm:p-9">
        <Eyebrow number="A">My approach</Eyebrow>
        <h2 className="mt-4 max-w-lg font-display text-4xl leading-none font-semibold tracking-[-0.055em]">Make the complex feel simple.</h2>
        <p className="mt-5 max-w-xl leading-relaxed text-muted">
          I like working across the stack because the best product decisions often happen where the interface meets the data. I start by understanding what people need to do, then work backward to choose the simplest system that supports them.
        </p>
        <Link href="/hire" className={`${secondary} mt-6 hover:bg-lime-300 transition-all transit`}>Work with me <span aria-hidden="true">↗</span></Link>
      </div>
      <Sculpture/>
    </div>
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {skills.map(skill=><article className="rounded-[7px] border border-line p-6" key={skill.title}>
        <Eyebrow number={skill.number}>Capabilities</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.045em]">{skill.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{skill.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {skill.tags.map(tag=><li key={tag} className="rounded border border-line px-2.5 py-1 font-mono text-sm text-muted">
            {tag}
          </li>)}
        </ul>
      </article>)}
    </div>
  </section>;
}

export default React.memo(AboutPage);