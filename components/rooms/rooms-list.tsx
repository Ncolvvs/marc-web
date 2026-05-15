import type { ProjectRoom } from "@/features/rooms/rooms.types";
import { RoomCard } from "./room-card";

type RoomsListProps = {
  rooms: ProjectRoom[];
};

export function RoomsList({ rooms }: RoomsListProps) {
  if (rooms.length === 0) {
    return (
      <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-8 text-center">
        <h3 className="text-lg font-semibold text-white">
          No hay secciones creadas
        </h3>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Divide el proyecto en habitaciones o zonas para generar IA,
          materiales y cotizaciones más precisas.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {rooms.map((room) => (
        <RoomCard key={room.id} room={room} />
      ))}
    </div>
  );
}