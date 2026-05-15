export type RoomType =
  | "facade"
  | "kitchen"
  | "bathroom"
  | "bedroom"
  | "living_room"
  | "terrace"
  | "commercial_area"
  | "office"
  | "other";

export type RoomStatus =
  | "pending"
  | "in_progress"
  | "ai_generated"
  | "quoted"
  | "approved";

export type ProjectRoom = {
  id: string;
  projectId: string;
  name: string;
  type: RoomType;
  description?: string;
  estimatedAreaM2?: number;
  status: RoomStatus;
  createdAt: string;
};

export type CreateRoomInput = {
  projectId: string;
  name: string;
  type: RoomType;
  description?: string;
  estimatedAreaM2?: number;
};