"use client";

import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectForm } from "@/components/projects/project-form";
import { createProject } from "@/features/projects/projects.api";
import type { ProjectFormValues } from "@/features/projects/projects.schema";
import { routes } from "@/lib/constants/routes";

export default function NewProjectPage() {
  const router = useRouter();

  async function handleCreateProject(values: ProjectFormValues) {
    const project = await createProject(values);
    router.push(`${routes.projects}/${project.id}`);
  }

  return (
    <div>
      <PageHeader
        title="Nuevo proyecto"
        description="Crea un proyecto para iniciar el flujo de imágenes, IA visual, materiales y cotización."
      />

      <ProjectForm onSubmit={handleCreateProject} />
    </div>
  );
}