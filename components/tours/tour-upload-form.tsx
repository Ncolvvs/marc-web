"use client";

import { useState } from "react";
import type { RoomTour360 } from "@/features/tours/tours.types";

type TourUploadFormProps = {
  initialTour?: RoomTour360 | null;
  onSave: (values: {
    originalImageUrl?: string;
    proposalImageUrl?: string;
    notes?: string;
  }) => void | Promise<void>;
};

export function TourUploadForm({ initialTour, onSave }: TourUploadFormProps) {
  const [originalImageUrl, setOriginalImageUrl] = useState(
    initialTour?.originalImageUrl ?? ""
  );
  const [proposalImageUrl, setProposalImageUrl] = useState(
    initialTour?.proposalImageUrl ?? ""
  );
  const [notes, setNotes] = useState(initialTour?.notes ?? "");
  const [isSaving, setIsSaving] = useState(false);

  function handleFileUpload(
    event: React.ChangeEvent<HTMLInputElement>,
    type: "original" | "proposal"
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    const url = URL.createObjectURL(file);

    if (type === "original") {
      setOriginalImageUrl(url);
    } else {
      setProposalImageUrl(url);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setIsSaving(true);

      await onSave({
        originalImageUrl,
        proposalImageUrl,
        notes,
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6"
    >
      <h3 className="text-lg font-semibold text-white">Imágenes 360</h3>

      <p className="mt-2 text-sm text-[#A1A1AA]">
        Sube la foto 360 original de la habitación y luego la versión propuesta
        editada externamente.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Foto 360 original
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(event) => handleFileUpload(event, "original")}
            className="block w-full cursor-pointer rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-[#A1A1AA] file:mr-4 file:rounded-xl file:border-0 file:bg-[#D4A574] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#0B0B0C]"
          />

          {originalImageUrl ? (
            <img
              src={originalImageUrl}
              alt="Original 360"
              className="mt-4 h-40 w-full rounded-2xl object-cover"
            />
          ) : null}
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Foto 360 propuesta
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(event) => handleFileUpload(event, "proposal")}
            className="block w-full cursor-pointer rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-[#A1A1AA] file:mr-4 file:rounded-xl file:border-0 file:bg-[#D4A574] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#0B0B0C]"
          />

          {proposalImageUrl ? (
            <img
              src={proposalImageUrl}
              alt="Propuesta 360"
              className="mt-4 h-40 w-full rounded-2xl object-cover"
            />
          ) : null}
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-[#A1A1AA]">Notas</label>

          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={4}
            placeholder="Ej: propuesta editada en ChatGPT con muro negro, iluminación cálida y terminaciones modernas..."
            className="w-full resize-none rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90 disabled:opacity-60"
        >
          {isSaving ? "Guardando..." : "Guardar tour 360"}
        </button>
      </div>
    </form>
  );
}