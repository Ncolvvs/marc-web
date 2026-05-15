"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { AiGenerationForm } from "@/components/ai/ai-generation-form";
import { GeneratedImageCard } from "@/components/ai/generated-image-card";
import { BeforeAfterViewer } from "@/components/ai/before-after-viewer";
import {
  generateImage,
  getGeneratedImages,
} from "@/features/ai/ai.api";
import type {
  AiRemodelStyle,
  GeneratedImage,
} from "@/features/ai/ai.types";

type ProjectAiPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function ProjectAiPage({ params }: ProjectAiPageProps) {
  const [projectId, setProjectId] = useState("");
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const selectedImage = images[0];

  useEffect(() => {
    async function loadParams() {
      const resolvedParams = await params;
      setProjectId(resolvedParams.id);

      const generatedImages = await getGeneratedImages(resolvedParams.id);
      setImages(generatedImages);
    }

    loadParams();
  }, [params]);

  async function handleGenerate(values: {
    originalImageUrl: string;
    style: AiRemodelStyle;
    prompt: string;
  }) {
    if (!projectId) return;

    const generatedImage = await generateImage({
      projectId,
      originalImageUrl: values.originalImageUrl,
      style: values.style,
      prompt: values.prompt,
    });

    setImages((current) => [generatedImage, ...current]);
  }

  return (
    <div>
      <PageHeader
        title="IA Visual"
        description="Genera propuestas visuales de remodelación a partir de imágenes reales del proyecto."
      />

      {projectId ? <ProjectTabs projectId={projectId} /> : null}

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <AiGenerationForm onGenerate={handleGenerate} />
        <BeforeAfterViewer image={selectedImage} />
      </div>

      <section className="mt-8">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">
            Propuestas generadas
          </h3>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Historial visual de variantes creadas para este proyecto.
          </p>
        </div>

        {images.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {images.map((image) => (
              <GeneratedImageCard key={image.id} image={image} />
            ))}
          </div>
        ) : (
          <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-8 text-center">
            <h3 className="text-lg font-semibold text-white">
              Aún no hay propuestas generadas
            </h3>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Sube una imagen del espacio y genera la primera propuesta visual.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}