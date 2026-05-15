"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { RoomForm } from "@/components/rooms/room-form";
import { createRoom } from "@/features/rooms/rooms.api";
import type { RoomFormValues } from "@/features/rooms/rooms.schema";
import type { RoomType } from "@/features/rooms/rooms.types";
import { projectRoutes } from "@/lib/constants/routes";

type NewRoomPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function NewRoomPage({ params }: NewRoomPageProps) {
  const { id } = use(params);
  const router = useRouter();

  async function handleCreateRoom(values: RoomFormValues) {
    const room = await createRoom({
      projectId: id,
      name: values.name,
      type: values.type as RoomType,
      description: values.description,
      estimatedAreaM2: values.estimatedAreaM2,
    });

    router.push(projectRoutes.roomDetail(id, room.id));
  }

  return (
    <div>
      <PageHeader
        title="Nueva sección"
        description="Crea una habitación, fachada o zona específica dentro del proyecto."
      />

      <ProjectTabs projectId={id} />

      <RoomForm onSubmit={handleCreateRoom} />
    </div>
  );
}