import Link from "next/link";
import { routes, projectRoutes } from "@/lib/constants/routes";

type ProjectTabsProps = {
  projectId: string;
};

export function ProjectTabs({ projectId }: ProjectTabsProps) {
  const baseUrl = `${routes.projects}/${projectId}`;

  const tabs = [
    { label: "Resumen", href: baseUrl },
    { label: "Secciones", href: projectRoutes.rooms(projectId) },
    { label: "IA Visual", href: `${baseUrl}/ia` },
    { label: "Materiales", href: `${baseUrl}/materiales` },
    { label: "Cotización", href: `${baseUrl}/cotizacion` },
    { label: "Propuesta", href: `${baseUrl}/propuesta` },
  ];

  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          className="rounded-2xl border border-[#1E1F23] bg-[#111214] px-4 py-2 text-sm text-[#A1A1AA] transition hover:text-white"
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}