"use client";

import { useState } from "react";
import type { AiRemodelStyle } from "@/features/ai/ai.types";
import { StyleSelector } from "./style-selector";

type AiGenerationFormProps = {
  onGenerate: (values: {
    originalImageUrl: string;
    style: AiRemodelStyle;
    prompt: string;
  }) => void | Promise<void>;
};

export function AiGenerationForm({ onGenerate }: AiGenerationFormProps) {
  const [style, setStyle] = useState<AiRemodelStyle>("modern");
  const [prompt, setPrompt] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!previewUrl || !prompt.trim()) return;

    try {
      setIsGenerating(true);

      await onGenerate({
        originalImageUrl: previewUrl,
        style,
        prompt,
      });

      setPrompt("");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6"
    >
      <h3 className="text-lg font-semibold text-white">
        Generar propuesta visual
      </h3>

      <p className="mt-2 text-sm text-[#A1A1AA]">
        Sube una imagen del espacio actual, selecciona un estilo y describe el
        resultado esperado.
      </p>

      <div className="mt-6 grid gap-6">
        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Imagen actual
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="block w-full cursor-pointer rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-[#A1A1AA] file:mr-4 file:rounded-xl file:border-0 file:bg-[#D4A574] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#0B0B0C]"
          />

          {previewUrl ? (
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#1E1F23]">
              <img
                src={previewUrl}
                alt="Imagen original"
                className="h-72 w-full object-cover"
              />
            </div>
          ) : null}
        </div>

        <div>
          <label className="mb-3 block text-sm text-[#A1A1AA]">
            Estilo visual
          </label>
          <StyleSelector value={style} onChange={setStyle} />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Instrucciones para la IA
          </label>

          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            rows={5}
            placeholder="Ej: reemplazar fachada por wall panel negro, agregar puerta vidriada central, iluminación superior cálida y conservar estructura actual..."
            className="w-full resize-none rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={isGenerating || !previewUrl || !prompt.trim()}
          className="rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isGenerating ? "Generando..." : "Generar imagen IA"}
        </button>
      </div>
    </form>
  );
}