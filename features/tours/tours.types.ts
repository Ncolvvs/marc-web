export type RoomTour360 = {
  id: string;
  projectId: string;
  roomId: string;
  originalImageUrl?: string;
  proposalImageUrl?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type SaveRoomTourInput = {
  projectId: string;
  roomId: string;
  originalImageUrl?: string;
  proposalImageUrl?: string;
  notes?: string;
};