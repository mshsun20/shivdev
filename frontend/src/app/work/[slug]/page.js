import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/pages/CaseStudyPage";
import { projects } from "@/data/projects";
export function generateStaticParams() { return projects.map(project => ({ slug: project.id })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find(item => item.id === slug);
  return { title: project ? project.name : "Project not found", description: project?.description };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const project = projects.find(item => item.id === slug);
  if (!project) notFound();
  return <CaseStudyPage project={project} />;
}
