import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { RoomsList } from "@/components/rooms/rooms-list";
import { getRoomsByProject } from "@/features/rooms/rooms.api";
import { projectRoutes } from "@/lib/constants/routes";

type ProjectRoomsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProjectRoomsPage({
  params,
}: ProjectRoomsPageProps) {
  const { id } = await params;
  const rooms = await getRoomsByProject(id);

  return (
    <div>
      <PageHeader
        title="Secciones del proyecto"
        description="Divide el proyecto en zonas o habitaciones para trabajar IA, materiales y cotización con más precisión."
        action={
          <Link
            href={projectRoutes.newRoom(id)}
            className="inline-flex rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90"
          >
            Nueva sección
          </Link>
        }
      />

      <ProjectTabs projectId={id} />

      <RoomsList rooms={rooms} />
    </div>
  );
}