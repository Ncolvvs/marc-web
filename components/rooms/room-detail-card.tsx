import Link from "next/link";
import type { ProjectRoom } from "@/features/rooms/rooms.types";
import { projectRoutes } from "@/lib/constants/routes";

type RoomDetailCardProps = {
  room: ProjectRoom;
};

export function RoomDetailCard({ room }: RoomDetailCardProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <article className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
        <h3 className="text-lg font-semibold text-white">
          Información de la sección
        </h3>

        <dl className="mt-6 grid gap-5 md:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-[#71717A]">
              Nombre
            </dt>
            <dd className="mt-1 text-sm text-white">{room.name}</dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-wide text-[#71717A]">
              Superficie
            </dt>
            <dd className="mt-1 text-sm text-white">
              {room.estimatedAreaM2 ? `${room.estimatedAreaM2} m²` : "Sin m²"}
            </dd>
          </div>
        </dl>

        <div className="mt-6">
          <p className="text-xs uppercase tracking-wide text-[#71717A]">
            Descripción
          </p>
          <p className="mt-2 text-sm leading-6 text-[#D4D4D8]">
            {room.description || "Sin descripción registrada."}
          </p>
        </div>
      </article>

      <aside className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6">
        <h3 className="text-lg font-semibold text-white">
          Acciones de la sección
        </h3>

        <div className="mt-6 grid gap-3">
          <Link
            href={projectRoutes.roomAi(room.projectId, room.id)}
            className="rounded-2xl bg-[#D4A574] px-5 py-3 text-center text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90"
          >
            Generar IA visual
          </Link>

          <Link
            href={projectRoutes.roomTour360(room.projectId, room.id)}
            className="rounded-2xl border border-[#1E1F23] px-5 py-3 text-center text-sm text-[#A1A1AA] transition hover:text-white"
          >
            Ver tour 360
          </Link>

          <Link
            href={projectRoutes.roomMaterials(room.projectId, room.id)}
            className="rounded-2xl border border-[#1E1F23] px-5 py-3 text-center text-sm text-[#A1A1AA] transition hover:text-white"
          >
            Buscar materiales
          </Link>

          <Link
            href={projectRoutes.roomQuotation(room.projectId, room.id)}
            className="rounded-2xl border border-[#1E1F23] px-5 py-3 text-center text-sm text-[#A1A1AA] transition hover:text-white"
          >
            Crear cotización parcial
          </Link>
        </div>
      </aside>
    </section>
  );
}