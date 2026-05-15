"use client";

import { useState } from "react";
import type { ClientFormValues } from "@/features/clients/clients.schema";

type ClientFormProps = {
  onSubmit?: (values: ClientFormValues) => void | Promise<void>;
};

const initialValues: ClientFormValues = {
  name: "",
  phone: "",
  email: "",
  address: "",
  notes: "",
};

export function ClientForm({ onSubmit }: ClientFormProps) {
  const [values, setValues] = useState<ClientFormValues>(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field: keyof ClientFormValues, value: string) {
    setValues((current) => ({
      ...current,
      [field]: value,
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
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Nombre del cliente
          </label>
          <input
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Ej: Carlos Muñoz"
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Teléfono
          </label>
          <input
            value={values.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="+56 9 1234 5678"
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">Correo</label>
          <input
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="cliente@email.com"
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#A1A1AA]">
            Dirección / comuna
          </label>
          <input
            value={values.address}
            onChange={(event) => updateField("address", event.target.value)}
            placeholder="Ej: Maipú, Santiago"
            className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-[#A1A1AA]">Notas</label>
          <textarea
            value={values.notes}
            onChange={(event) => updateField("notes", event.target.value)}
            placeholder="Ej: quiere remodelar fachada, necesita propuesta visual..."
            rows={5}
            className="w-full resize-none rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#52525B] focus:border-[#D4A574]"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Guardando..." : "Guardar cliente"}
        </button>
      </div>
    </form>
  );
}