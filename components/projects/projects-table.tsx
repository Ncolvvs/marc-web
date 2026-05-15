import Link from "next/link";
import type { Project } from "@/features/projects/projects.types";
import { routes } from "@/lib/constants/routes";

type ProjectsTableProps = {
  projects: Project[];
};

const statusLabels: Record<Project["status"], string> = {
  new: "Nuevo",
  analysis: "En análisis",
  ai_generated: "IA generada",
  quoted: "Cotizado",
  sent: "Enviado",
  approved: "Aprobado",
  rejected: "Rechazado",
};

export function ProjectsTable({ projects }: ProjectsTableProps) {
  if (projects.length === 0) {
    return (
      <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-8 text-center">
        <h3 className="text-lg font-semibold text-white">
          No hay proyectos registrados
        </h3>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Crea tu primer proyecto para comenzar con imágenes, IA y cotización.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#1E1F23] bg-[#111214]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-[#1E1F23] text-[#A1A1AA]">
            <tr>
              <th className="px-6 py-4 font-medium">Proyecto</th>
              <th className="px-6 py-4 font-medium">Cliente</th>
              <th className="px-6 py-4 font-medium">Tipo</th>
              <th className="px-6 py-4 font-medium">Estado</th>
              <th className="px-6 py-4 font-medium">Presupuesto</th>
              <th className="px-6 py-4 font-medium"></th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) => (
              <tr
                key={project.id}
                className="border-b border-[#1E1F23] last:border-b-0"
              >
                <td className="px-6 py-4">
                  <p className="font-medium text-white">{project.title}</p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    {project.style || "Sin estilo definido"}
                  </p>
                </td>

                <td className="px-6 py-4 text-[#D4D4D8]">
                  {project.clientName}
                </td>

                <td className="px-6 py-4 text-[#D4D4D8]">
                  {project.propertyType}
                </td>

                <td className="px-6 py-4">
                  <span className="rounded-full border border-[#1E1F23] bg-[#0B0B0C] px-3 py-1 text-xs text-[#D4A574]">
                    {statusLabels[project.status]}
                  </span>
                </td>

                <td className="px-6 py-4 text-[#A1A1AA]">
                  {project.estimatedBudget
                    ? new Intl.NumberFormat("es-CL", {
                        style: "currency",
                        currency: "CLP",
                      }).format(project.estimatedBudget)
                    : "Sin monto"}
                </td>

                <td className="px-6 py-4 text-right">
                  <Link
                    href={`${routes.projects}/${project.id}`}
                    className="text-sm font-medium text-[#D4A574] hover:opacity-80"
                  >
                    Ver proyecto
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}