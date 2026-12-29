"use client";
import React from "react";
import Link from "next/link";
import PageIntro from "../PageIntro";
import Eyebrow from "../Eyebrow";
import ProjectArt from "../ProjectArt";
import Icon from "../Icon";
import { projects } from "@/data/projects";

const frame = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";
const secondary = "inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] border border-line px-5 text-sm font-semibold text-ink hover:bg-panel";

const CaseStudyPage = ({ project }) => {
  const index = projects.findIndex(item => item.id === project.id);
  const next = projects[(index + 1) % projects.length];

  return <section className={`${frame} py-10 lg:py-15`}>
    <Link href="/work" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-signal hover:underline"><Icon name="left" size={16}/> All projects</Link>
    <PageIntro number={`0${index+1}`} label={project.type} title={project.name}>{project.description}</PageIntro>
    <div className="grid items-start gap-7 lg:grid-cols-[1.35fr_1fr]"><div className="overflow-hidden rounded-[7px] border border-line" role="img" aria-label={`${project.name} interface concept`}><ProjectArt project={project}/></div>
      <div className="grid gap-6">{[["01","The challenge",project.challenge],["02","The approach",project.approach]].map(([number,title,body])=><div key={number} className="border-b border-line pb-5"><Eyebrow number={number}>{title}</Eyebrow><p className="mt-3 leading-relaxed text-muted">{body}</p></div>)}<div className="flex flex-wrap gap-2">{project.tags.map(tag=><span key={tag} className="rounded border border-line px-3 py-1.5 font-mono text-sm text-muted">{tag}</span>)}</div></div>
    </div>
    <Link href={`/work/${next.id}`} className={`${secondary} mt-8`}>Next project <Icon name="right" size={16}/></Link>
  </section>;
}

export default React.memo(CaseStudyPage);