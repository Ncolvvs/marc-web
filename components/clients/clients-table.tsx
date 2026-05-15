import Link from "next/link";
import type { Client } from "@/features/clients/clients.types";
import { routes } from "@/lib/constants/routes";

type ClientsTableProps = {
  clients: Client[];
};

export function ClientsTable({ clients }: ClientsTableProps) {
  if (clients.length === 0) {
    return (
      <div className="rounded-[24px] border border-[#1E1F23] bg-[#111214] p-8 text-center">
        <h3 className="text-lg font-semibold text-white">
          No hay clientes registrados
        </h3>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Crea tu primer cliente para comenzar a gestionar proyectos.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#1E1F23] bg-[#111214]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-[#1E1F23] text-[#A1A1AA]">
            <tr>
              <th className="px-6 py-4 font-medium">Cliente</th>
              <th className="px-6 py-4 font-medium">Teléfono</th>
              <th className="px-6 py-4 font-medium">Ubicación</th>
              <th className="px-6 py-4 font-medium">Estado</th>
              <th className="px-6 py-4 font-medium">Fecha</th>
              <th className="px-6 py-4 font-medium"></th>
            </tr>
          </thead>

          <tbody>
            {clients.map((client) => (
              <tr
                key={client.id}
                className="border-b border-[#1E1F23] last:border-b-0"
              >
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-white">{client.name}</p>
                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      {client.email || "Sin correo"}
                    </p>
                  </div>
                </td>

                <td className="px-6 py-4 text-[#D4D4D8]">{client.phone}</td>

                <td className="px-6 py-4 text-[#D4D4D8]">
                  {client.address || "Sin dirección"}
                </td>

                <td className="px-6 py-4">
                  <span className="rounded-full border border-[#1E1F23] bg-[#0B0B0C] px-3 py-1 text-xs text-[#D4A574]">
                    {client.status === "active" ? "Activo" : "Inactivo"}
                  </span>
                </td>

                <td className="px-6 py-4 text-[#A1A1AA]">
                  {new Date(client.createdAt).toLocaleDateString("es-CL")}
                </td>

                <td className="px-6 py-4 text-right">
                  <Link
                    href={`${routes.clients}/${client.id}`}
                    className="text-sm font-medium text-[#D4A574] hover:opacity-80"
                  >
                    Ver detalle
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}