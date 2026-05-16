export const routes = {
  home: "/",
  login: "/login",
  dashboard: "/dashboard",
  clients: "/dashboard/clientes",
  newClient: "/dashboard/clientes/nuevo",
  chat: "/dashboard/chat",
  projects: "/dashboard/proyectos",
  newProject: "/dashboard/proyectos/nuevo",
  quotations: "/dashboard/cotizaciones",
  materials: "/dashboard/materiales",
  settings: "/dashboard/configuracion",
} as const;

export const dashboardNavItems = [
  {
    label: "Dashboard",
    href: routes.dashboard,
  },
  {
    label: "Clientes",
    href: routes.clients,
  },
  {
    label: "Workspace IA",
    href: "/dashboard/chat",
  },
  {
    label: "Proyectos",
    href: routes.projects,
  },
  {
    label: "Cotizaciones",
    href: routes.quotations,
  },
  {
    label: "Materiales",
    href: routes.materials,
  },
  {
    label: "Configuración",
    href: routes.settings,
  },
] as const;

export const projectRoutes = {
  detail: (projectId: string) => `/dashboard/proyectos/${projectId}`,
  rooms: (projectId: string) => `/dashboard/proyectos/${projectId}/secciones`,
  newRoom: (projectId: string) =>
    `/dashboard/proyectos/${projectId}/secciones/nueva`,
  roomDetail: (projectId: string, roomId: string) =>
    `/dashboard/proyectos/${projectId}/secciones/${roomId}`,
  roomAi: (projectId: string, roomId: string) =>
    `/dashboard/proyectos/${projectId}/secciones/${roomId}/ia`,
  roomMaterials: (projectId: string, roomId: string) =>
    `/dashboard/proyectos/${projectId}/secciones/${roomId}/materiales`,
  roomQuotation: (projectId: string, roomId: string) =>
    `/dashboard/proyectos/${projectId}/secciones/${roomId}/cotizacion`,
  roomTour360: (projectId: string, roomId: string) =>
  `/dashboard/proyectos/${projectId}/secciones/${roomId}/tour-360`,
};