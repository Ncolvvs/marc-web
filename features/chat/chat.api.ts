import type {
  ChatConversation,
  ChatMessage,
} from "./chat.types";

const mockConversation: ChatConversation = {
  id: "1",
  projectId: "1",
  title: "Remodelación local Maipú",
  createdAt: new Date().toISOString(),

  messages: [
    {
      id: "1",
      role: "assistant",
      type: "text",
      content:
        "Hola. Sube imágenes del espacio y dime qué quieres remodelar o construir.",
      createdAt: new Date().toISOString(),
    },
  ],
};

export async function getConversation(): Promise<ChatConversation> {
  return Promise.resolve(mockConversation);
}

export async function sendMessage(input: {
  content: string;
  imageUrl?: string;
}): Promise<ChatMessage[]> {
  const userMessage: ChatMessage = {
    id: crypto.randomUUID(),
    role: "user",
    type: input.imageUrl ? "image" : "text",
    content: input.content,
    imageUrl: input.imageUrl,
    createdAt: new Date().toISOString(),
  };

  const loadingMessage: ChatMessage = {
    id: crypto.randomUUID(),
    role: "assistant",
    type: "status",
    content: "Generando propuesta visual...",
    createdAt: new Date().toISOString(),
  };

  const resultMessage: ChatMessage = {
    id: crypto.randomUUID(),
    role: "assistant",
    type: "generated_result",
    content:
      "Preparé una propuesta visual moderna para este espacio.",
    createdAt: new Date().toISOString(),

    generatedImages: [
      {
        id: crypto.randomUUID(),
        imageUrl:
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200",
        prompt:
          "Fachada moderna negra con iluminación cálida y wall panel.",
        createdAt: new Date().toISOString(),
      },
    ],
  };

  return Promise.resolve([
    userMessage,
    loadingMessage,
    resultMessage,
  ]);
}