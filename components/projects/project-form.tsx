"use client";

import { useState } from "react";
import type { ProjectFormValues } from "@/features/projects/projects.schema";

type ProjectFormProps = {
  onSubmit?: (values: ProjectFormValues) => void | Promise<void>;
};

const initialValues: ProjectFormValues = {
  clientId: "",
  title: "",
  description: "",
  propertyType: "",
  style: "",
  estimatedBudget: undefined,
};

export function ProjectForm({ onSubmit }: ProjectFormProps) {
  const [values, setValues] = useState<ProjectFormValues>(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field: keyof ProjectFormValues, value: string) {
    setValues((current) => ({
      ...current,
      [field]: field === "estimatedBudget" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      await onSubmit?.(values);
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
          <label className="mb-2 block text-sm text-[#A1A1AA]">Cliente</label>
          <input
            value={values.clientId}
            onChange={(event) => updateField("clientId", event.target.value)}
            placeholder="ID cliente temporal. Ej: 1"
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Tipo de propiedad
          </label>
          <input
            value={values.propertyType}
            onChange={(event) =>
              updateField("propertyType", event.target.value)
            }
            placeholder="Local comercial, casa, departamento..."
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Nombre del proyecto
          </label>
          <input
            value={values.title}
            onChange={(event) => updateField("title", event.target.value)}
            placeholder="Ej: Remodelación fachada local comercial"
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Estilo deseado
          </label>
          <input
            value={values.style}
            onChange={(event) => updateField("style", event.target.value)}
            placeholder="Moderno, industrial, minimalista..."
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Presupuesto estimado
          </label>
          <input
            type="number"
            value={values.estimatedBudget ?? ""}
            onChange={(event) =>
              updateField("estimatedBudget", event.target.value)
            }
            placeholder="Ej: 3500000"
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Descripción
          </label>
          <textarea
            value={values.description}
            onChange={(event) =>
              updateField("description", event.target.value)
            }
            rows={5}
            placeholder="Describe lo que quiere lograr el cliente..."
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
          {isSubmitting ? "Guardando..." : "Guardar proyecto"}
        </button>
      </div>
    </form>
  );
}