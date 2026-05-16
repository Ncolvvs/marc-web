import type { RoomTour360, SaveRoomTourInput } from "./tours.types";

const STORAGE_KEY = "marc_room_tours_360";

function getStoredTours(): RoomTour360[] {
  if (typeof window === "undefined") return [];

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) return [];

  try {
    return JSON.parse(raw) as RoomTour360[];
  } catch {
    return [];
  }
}

function saveStoredTours(tours: RoomTour360[]) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tours));
}

export async function getRoomTour(input: {
  projectId: string;
  roomId: string;
}): Promise<RoomTour360 | null> {
  const tours = getStoredTours();

  const tour = tours.find(
    (item) =>
      item.projectId === input.projectId && item.roomId === input.roomId
  );

  return Promise.resolve(tour ?? null);
}

export async function saveRoomTour(
  input: SaveRoomTourInput
): Promise<RoomTour360> {
  const tours = getStoredTours();

  const existingTour = tours.find(
    (item) => item.projectId === input.projectId && item.roomId === input.roomId
  );

  const tour: RoomTour360 = {
    id: existingTour?.id ?? crypto.randomUUID(),
    projectId: input.projectId,
    roomId: input.roomId,
    originalImageUrl: input.originalImageUrl ?? existingTour?.originalImageUrl,
    proposalImageUrl: input.proposalImageUrl ?? existingTour?.proposalImageUrl,
    notes: input.notes ?? existingTour?.notes,
    createdAt: existingTour?.createdAt ?? new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const nextTours = [
    tour,
    ...tours.filter(
      (item) =>
        !(item.projectId === input.projectId && item.roomId === input.roomId)
    ),
  ];

  saveStoredTours(nextTours);

  return Promise.resolve(tour);
}