import Link from "next/link";
import { routes } from "@/lib/constants/routes";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0B0B0C] px-6 text-white">
      <section className="max-w-md text-center">
        <p className="text-sm font-medium text-[#D4A574]">404</p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Página no encontrada
        </h1>

        <p className="mt-4 text-sm text-[#A1A1AA]">
          La página que buscas no existe o fue movida.
        </p>

        <Link
          href={routes.dashboard}
          className="mt-8 inline-flex rounded-2xl bg-[#D4A574] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90"
        >
          Volver al dashboard
        </Link>
      </section>
    </main>
  );
}