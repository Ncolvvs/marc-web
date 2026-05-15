import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { RoomDetailCard } from "@/components/rooms/room-detail-card";
import { getRoomById } from "@/features/rooms/rooms.api";

type RoomDetailPageProps = {
  params: Promise<{
    id: string;
    roomId: string;
  }>;
};

export default async function RoomDetailPage({ params }: RoomDetailPageProps) {
  const { id, roomId } = await params;

  const room = await getRoomById({
    projectId: id,
    roomId,
  });

  if (!room) {
    notFound();
  }

  return (
    <div>
      <PageHeader
        title={room.name}
        description="Detalle de la sección y accesos a IA visual, materiales y cotización parcial."
      />

      <ProjectTabs projectId={id} />

      <RoomDetailCard room={room} />
    </div>
  );
}