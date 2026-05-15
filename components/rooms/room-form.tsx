"use client";

import { useState } from "react";
import type { RoomFormValues } from "@/features/rooms/rooms.schema";
import type { RoomType } from "@/features/rooms/rooms.types";

type RoomFormProps = {
  onSubmit: (values: RoomFormValues) => void | Promise<void>;
};

const roomTypes: { label: string; value: RoomType }[] = [
  { label: "Fachada", value: "facade" },
  { label: "Cocina", value: "kitchen" },
  { label: "Baño", value: "bathroom" },
  { label: "Dormitorio", value: "bedroom" },
  { label: "Living", value: "living_room" },
  { label: "Terraza", value: "terrace" },
  { label: "Área comercial", value: "commercial_area" },
  { label: "Oficina", value: "office" },
  { label: "Otro", value: "other" },
];

const initialValues: RoomFormValues = {
  name: "",
  type: "facade",
  description: "",
  estimatedAreaM2: undefined,
};

export function RoomForm({ onSubmit }: RoomFormProps) {
  const [values, setValues] = useState<RoomFormValues>(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field: keyof RoomFormValues, value: string) {
    setValues((current) => ({
      ...current,
      [field]: field === "estimatedAreaM2" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-6"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Nombre de la sección
          </label>
          <input
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Ej: Fachada principal"
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">Tipo</label>
          <select
            value={values.type}
            onChange={(event) => updateField("type", event.target.value)}
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none focus:border-[#D4A574]"
          >
            {roomTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Superficie estimada m²
          </label>
          <input
            type="number"
            value={values.estimatedAreaM2 ?? ""}
            onChange={(event) =>
              updateField("estimatedAreaM2", event.target.value)
            }
            placeholder="Ej: 18"
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Descripción
          </label>
          <textarea
            value={values.description}
            onChange={(event) => updateField("description", event.target.value)}
            rows={5}
            placeholder="Describe qué se quiere modificar en esta zona..."
            className="w-full resize-none rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90 disabled:opacity-60"
        >
          {isSubmitting ? "Guardando..." : "Guardar sección"}
        </button>
      </div>
    </form>
  );
}