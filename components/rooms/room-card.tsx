import Link from "next/link";
import type { ProjectRoom } from "@/features/rooms/rooms.types";
import { projectRoutes } from "@/lib/constants/routes";

type RoomCardProps = {
  room: ProjectRoom;
};

const roomTypeLabels: Record<ProjectRoom["type"], string> = {
  facade: "Fachada",
  kitchen: "Cocina",
  bathroom: "Baño",
  bedroom: "Dormitorio",
  living_room: "Living",
  terrace: "Terraza",
  commercial_area: "Área comercial",
  office: "Oficina",
  other: "Otro",
};

const statusLabels: Record<ProjectRoom["status"], string> = {
  pending: "Pendiente",
  in_progress: "En progreso",
  ai_generated: "IA generada",
  quoted: "Cotizada",
  approved: "Aprobada",
};

export function RoomCard({ room }: RoomCardProps) {
  return (
    <article className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
      <div className="mb-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-[#0B0B0C] px-3 py-1 text-xs text-[#D4A574]">
          {roomTypeLabels[room.type]}
        </span>

        <span className="rounded-full bg-[#0B0B0C] px-3 py-1 text-xs text-[#A1A1AA]">
          {statusLabels[room.status]}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-white">{room.name}</h3>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#A1A1AA]">
        {room.description || "Sin descripción registrada."}
      </p>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-xs text-[#71717A]">
          {room.estimatedAreaM2 ? `${room.estimatedAreaM2} m² aprox.` : "Sin m²"}
        </p>

        <Link
          href={projectRoutes.roomDetail(room.projectId, room.id)}
          className="text-sm font-medium text-[#D4A574] hover:opacity-80"
        >
          Ver sección
        </Link>
      </div>
    </article>
  );
}