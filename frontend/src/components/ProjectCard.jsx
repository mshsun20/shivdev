import Link from "next/link";
import Icon from "./Icon";
import ProjectArt from "./ProjectArt";
export default function ProjectCard({ project, index }) {
  return <article className="min-w-0">
    <Link href={`/work/${project.id}`} className="group block h-full overflow-hidden rounded-[7px] border border-line bg-panel hover:border-muted">
      <ProjectArt project={project} />
      <div className="p-5"><div className="flex items-center justify-between gap-2 font-mono text-xs tracking-[0.09em] text-muted"><span>{project.type}</span><span>0{index + 1}</span></div>
        <div className="mt-2 flex items-center justify-between gap-3"><h3 className="font-display text-2xl font-semibold tracking-[-0.045em]">{project.name}</h3><span className="grid size-9 shrink-0 place-items-center rounded-full border border-line group-hover:bg-acid group-hover:text-[#181d0c]"><Icon name="out" size={16}/></span></div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      </div>
    </Link>
  </article>;
}
