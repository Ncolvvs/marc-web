import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectsTable } from "@/components/projects/projects-table";
import { getProjects } from "@/features/projects/projects.api";
import { routes } from "@/lib/constants/routes";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <PageHeader
        title="Proyectos"
        description="Gestiona remodelaciones, propuestas visuales, cotizaciones y seguimiento comercial."
        action={
          <Link
            href={routes.newProject}
            className="inline-flex rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90"
          >
            Nuevo proyecto
          </Link>
        }
      />

      <ProjectsTable projects={projects} />
    </div>
  );
}