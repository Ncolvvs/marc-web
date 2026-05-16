export type ChatRole = "user" | "assistant" | "system";

export type ChatMessageType =
  | "text"
  | "image"
  | "generated_result"
  | "status";

export type ChatGeneratedImage = {
  id: string;
  imageUrl: string;
  prompt: string;
  createdAt: string;
};

export type ChatMessage = {
  id: string;
  role: ChatRole;
  type: ChatMessageType;
  content: string;
  createdAt: string;

  imageUrl?: string;

  generatedImages?: ChatGeneratedImage[];
};

export type ChatConversation = {
  id: string;
  projectId?: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
};