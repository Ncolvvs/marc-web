import type { CreateRoomInput, ProjectRoom } from "./rooms.types";

const roomsByProject: Record<string, ProjectRoom[]> = {
  "1": [
    {
      id: "1",
      projectId: "1",
      name: "Fachada principal",
      type: "facade",
      description:
        "Cambio visual de fachada, puerta vidriada, wall panel negro e iluminación.",
      estimatedAreaM2: 18,
      status: "in_progress",
      createdAt: "2026-05-14",
    },
    {
      id: "2",
      projectId: "1",
      name: "Acceso interior",
      type: "commercial_area",
      description:
        "Mejora del ingreso, cielo negro, muro blanco y terminaciones interiores.",
      estimatedAreaM2: 12,
      status: "pending",
      createdAt: "2026-05-14",
    },
  ],
};

export async function getRoomsByProject(
  projectId: string
): Promise<ProjectRoom[]> {
  return Promise.resolve(roomsByProject[projectId] ?? []);
}

export async function getRoomById(input: {
  projectId: string;
  roomId: string;
}): Promise<ProjectRoom | null> {
  const rooms = roomsByProject[input.projectId] ?? [];
  const room = rooms.find((item) => item.id === input.roomId);

  return Promise.resolve(room ?? null);
}

export async function createRoom(input: CreateRoomInput): Promise<ProjectRoom> {
  const room: ProjectRoom = {
    id: crypto.randomUUID(),
    projectId: input.projectId,
    name: input.name,
    type: input.type,
    description: input.description,
    estimatedAreaM2: input.estimatedAreaM2,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  const current = roomsByProject[input.projectId] ?? [];
  roomsByProject[input.projectId] = [room, ...current];

  return Promise.resolve(room);
}