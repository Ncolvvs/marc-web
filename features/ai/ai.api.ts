import type { GeneratedImage, GenerateImageInput } from "./ai.types";

const mockGeneratedImages: GeneratedImage[] = [
  {
    id: "1",
    projectId: "1",
    originalImageUrl:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200",
    generatedImageUrl:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200",
    style: "modern",
    prompt: "Fachada moderna con wall panel negro, vidrio e iluminación cálida.",
    createdAt: "2026-05-14",
  },
];

export async function getGeneratedImages(
  projectId: string
): Promise<GeneratedImage[]> {
  return Promise.resolve(
    mockGeneratedImages.filter((image) => image.projectId === projectId)
  );
}

export async function generateImage(
  input: GenerateImageInput
): Promise<GeneratedImage> {
  const generatedImage: GeneratedImage = {
    id: crypto.randomUUID(),
    projectId: input.projectId,
    originalImageUrl: input.originalImageUrl,
    generatedImageUrl:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200",
    style: input.style,
    prompt: input.prompt,
    createdAt: new Date().toISOString(),
  };

  mockGeneratedImages.unshift(generatedImage);

  return Promise.resolve(generatedImage);
}