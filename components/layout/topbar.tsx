export function Topbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-[#1E1F23] bg-[#0B0B0C]/80 px-6 backdrop-blur">
      <div>
        <p className="text-sm text-[#A1A1AA]">Panel de control</p>
        <h1 className="text-lg font-semibold text-white">
          Gestión de proyectos IA
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-white">Empresa demo</p>
          <p className="text-xs text-[#A1A1AA]">Administrador</p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111214] text-sm font-semibold text-[#D4A574]">
          M
        </div>
      </div>
    </header>
  );
}