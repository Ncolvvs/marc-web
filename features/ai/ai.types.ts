export type AiRemodelStyle =
  | "modern"
  | "minimalist"
  | "industrial"
  | "premium"
  | "warm"
  | "commercial";

export type GeneratedImage = {
  id: string;
  projectId: string;
  originalImageUrl: string;
  generatedImageUrl: string;
  style: AiRemodelStyle;
  prompt: string;
  createdAt: string;
};

export type GenerateImageInput = {
  projectId: string;
  originalImageUrl: string;
  style: AiRemodelStyle;
  prompt: string;
};