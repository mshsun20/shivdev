"use client";
import React from "react";
import PageIntro from "../PageIntro";
import ProjectGrid from "../ProjectGrid";
import { projects } from "@/data/projects";

const filters = ["All projects","Full Stack","Frontend","Backend"];

const WorkPage = () => {
  const [filter,setFilter] = React.useState("All projects");
  const filtered = projects.filter(project => filter === "All projects" || project.category === filter);

  return <section className="mx-auto w-full max-w-360 px-5 py-12 sm:px-10 lg:px-16 lg:py-18">
    <PageIntro number="01" label="Portfolio" title="Selected work">Three concept projects that show how I approach interfaces, product architecture, and the systems behind them.</PageIntro>
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
      {filters.map(value=><button key={value} type="button" aria-pressed={filter===value} onClick={()=>setFilter(value)} className={`min-h-11 cursor-pointer rounded-sm border px-4 text-sm font-semibold ${filter===value ? "border-acid bg-acid text-[#181d0c]" : "border-line hover:bg-panel"}`}>{value}</button>)}
    </div><span aria-live="polite" className="font-mono text-sm text-muted">{filtered.length} {filtered.length===1?"project":"projects"}</span></div>
    <ProjectGrid items={filtered} allProjects={projects}/>
  </section>;
}

export default React.memo(WorkPage);