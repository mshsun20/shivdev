import ProjectCard from "./ProjectCard";
export default function ProjectGrid({ items, allProjects }) {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map(project => <ProjectCard key={project.id} project={project} index={allProjects.findIndex(item => item.id === project.id)} />)}</div>;
}
