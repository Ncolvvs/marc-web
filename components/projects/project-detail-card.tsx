import type { Project } from "@/features/projects/projects.types";
import { ProjectStatusTimeline } from "./project-status-timeline";

type ProjectDetailCardProps = {
  project: Project;
};

export function ProjectDetailCard({ project }: ProjectDetailCardProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <article className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
        <h3 className="text-lg font-semibold text-white">
          Información del proyecto
        </h3>

        <dl className="mt-6 grid gap-5 md:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-[#71717A]">
              Cliente
            </dt>
            <dd className="mt-1 text-sm text-white">{project.clientName}</dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-wide text-[#71717A]">
              Tipo
            </dt>
            <dd className="mt-1 text-sm text-white">{project.propertyType}</dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-wide text-[#71717A]">
              Estilo
            </dt>
            <dd className="mt-1 text-sm text-white">
              {project.style || "Sin estilo definido"}
            </dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-wide text-[#71717A]">
              Presupuesto estimado
            </dt>
            <dd className="mt-1 text-sm text-white">
              {project.estimatedBudget
                ? new Intl.NumberFormat("es-CL", {
                    style: "currency",
                    currency: "CLP",
                  }).format(project.estimatedBudget)
                : "Sin monto"}
            </dd>
          </div>
        </dl>

        <div className="mt-6">
          <p className="text-xs uppercase tracking-wide text-[#71717A]">
            Descripción
          </p>
          <p className="mt-2 text-sm leading-6 text-[#D4D4D8]">
            {project.description || "Sin descripción registrada."}
          </p>
        </div>
      </article>

      <ProjectStatusTimeline currentStatus={project.status} />
    </section>
  );
}