export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0B0B0C] px-6 text-white">
      <section className="w-full max-w-md rounded-[28px] border border-[#1E1F23] bg-[#111214] p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Marc</h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Ingresa al copiloto IA para remodelaciones y construcción.
          </p>
        </div>

        <form className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-[#A1A1AA]">
              Correo electrónico
            </label>
            <input
              type="email"
              placeholder="admin@marc.cl"
              className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm outline-none transition placeholder:text-[#52525B] focus:border-[#D4A574]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#A1A1AA]">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-2xl border border-[#1E1F23] bg-[#0B0B0C] px-4 py-3 text-sm outline-none transition placeholder:text-[#52525B] focus:border-[#D4A574]"
            />
          </div>

          <button
            type="button"
            className="w-full rounded-2xl bg-[#D4A574] px-4 py-3 text-sm font-semibold text-[#0B0B0C] transition hover:opacity-90"
          >
            Ingresar
          </button>
        </form>
      </section>
    </main>
  );
}