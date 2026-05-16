"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { TourUploadForm } from "@/components/tours/tour-upload-form";
import { TourComparison } from "@/components/tours/tour-comparison";
import { getRoomTour, saveRoomTour } from "@/features/tours/tours.api";
import type { RoomTour360 } from "@/features/tours/tours.types";

export default function RoomTour360Page() {
  const params = useParams<{
    id: string;
    roomId: string;
  }>();

  const [tour, setTour] = useState<RoomTour360 | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadTour() {
      const data = await getRoomTour({
        projectId: params.id,
        roomId: params.roomId,
      });

      setTour(data);
      setIsLoading(false);
    }

    loadTour();
  }, [params.id, params.roomId]);

  async function handleSave(values: {
    originalImageUrl?: string;
    proposalImageUrl?: string;
    notes?: string;
  }) {
    const savedTour = await saveRoomTour({
      projectId: params.id,
      roomId: params.roomId,
      ...values,
    });

    setTour(savedTour);
  }

  return (
    <div>
      <PageHeader
        title="Tour 360"
        description="Carga imágenes panorámicas 360 de la habitación y compara el estado actual con la propuesta editada."
      />

      <ProjectTabs projectId={params.id} />

      <div className="grid gap-8">
        <TourUploadForm initialTour={tour} onSave={handleSave} />

        {isLoading ? (
          <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-8 text-center">
            <p className="text-sm text-[#A1A1AA]">Cargando tour 360...</p>
          </div>
        ) : (
          <TourComparison tour={tour} />
        )}
      </div>
    </div>
  );
}