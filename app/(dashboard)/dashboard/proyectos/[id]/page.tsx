import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectDetailCard } from "@/components/projects/project-detail-card";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { getProjectById } from "@/features/projects/projects.api";

type ProjectDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div>
      <PageHeader
        title={project.title}
        description="Resumen del proyecto y acceso rápido a IA visual, materiales, cotización y propuesta."
      />

      <ProjectTabs projectId={project.id} />

      <ProjectDetailCard project={project} />
    </div>
  );
}