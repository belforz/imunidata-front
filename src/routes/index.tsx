import { useRef } from "react";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

interface Route {
  id: string;
  method: HttpMethod;
  path: string;
  label: string;
  description: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

export const METHOD_STYLES: Record<
  HttpMethod,
  {
    badge: string;
    bg: string;
    border: string;
    text: string;
  }
> = {
  GET: {
    badge: "bg-green-700",
    bg: "bg-green-50",
    border: "border-green-300",
    text: "text-green-800",
  },
  POST: {
    badge: "bg-blue-800",
    bg: "bg-blue-50",
    border: "border-blue-300",
    text: "text-blue-800",
  },
  PUT: {
    badge: "bg-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-300",
    text: "text-amber-800",
  },
  DELETE: {
    badge: "bg-red-600",
    bg: "bg-red-50",
    border: "border-red-300",
    text: "text-red-800",
  },
  PATCH: {
    badge: "bg-purple-700",
    bg: "bg-purple-50",
    border: "border-purple-300",
    text: "text-purple-800",
  },
};

export const ROUTES: Route[] = [
  {
    id: "dashboard-vacinacao",
    method: "GET", 
    path: "/dashboard",
    label: "Dashboard Vacinacoes",
    description: "Painel analítico com gráficos estatísticos de imunização",
  },
  {
    id: "get-vacinacao",
    method: "GET",
    path: "/vacinacao{id}",
    label: "Buscar Vacinação",
    description: "Busca uma vacinação pelo ID",
  },
  {
    id: "post-vacinacao",
    method: "POST",
    path: "/vacinacao",
    label: "Cadastrar Vacinação",
    description: "Cadastra uma nova vacinação no sistema",
  },
  {
    id: "put-vacinacao",
    method: "PUT",
    path: "/vacinacao/{id}",
    label: "Atualizar Vacinação",
    description: "Atualiza dados de uma vacinação existente",
  },
  {
    id: "delete-vacinacao",
    method: "DELETE",
    path: "/vacinacao/{id}",
    label: "Remover Vacinação",
    description: "Remove permanentemente o registro da vacinação",
  },
  {
    id: "get-vacinacao-todos",
    method: "GET", 
    path: "/vacinacao",
    label: "Buscar Todos Vacinações",
    description: "Busca todas as vacinações com paginação",
  },
  {
    id: "get-vacinacao-filtros",
    method: "GET",
    path: "/vacinacao?filtros",
    label: "por Filtros",
    description: "Filtra vacinações por campos opcionais",
  },
];

export function Routers({ routes, activeId, onActiveChange }: { routes: Route[], activeId: string, onActiveChange: (id: string) => void }) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function focusAndActivate(nextIndex: number) {
    const nextRoute = routes[nextIndex];
    if (!nextRoute) return;
    onActiveChange(nextRoute.id);
    requestAnimationFrame(() => {
      tabRefs.current[nextIndex]?.focus();
    });
  }

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    if (routes.length === 0) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % routes.length;
      focusAndActivate(nextIndex);
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      const nextIndex = (currentIndex - 1 + routes.length) % routes.length;
      focusAndActivate(nextIndex);
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      focusAndActivate(0);
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      focusAndActivate(routes.length - 1);
    }
  }

  return (
    <div
      className="flex items-end gap-1 border-b-2 border-blue-800 overflow-x-auto"
      role="tablist"
      aria-label="Navegação de endpoints"
      aria-orientation="horizontal"
    >
      {routes.map((route, index) => {
        const isActive = route.id === activeId;
        const ms = METHOD_STYLES[route.method as HttpMethod];
        const tabId = `tab-${route.id}`;
        const panelId = `panel-${route.id}`;
        return (
          <button
            key={route.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            onClick={() => onActiveChange(route.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            role="tab"
            id={tabId}
            aria-selected={isActive}
            aria-controls={panelId}
            tabIndex={isActive ? 0 : -1}
            className={[
              "flex flex-col gap-1 min-w-[140px] rounded-t-lg px-4 py-2.5 text-left",
              "transition-colors duration-100",
              isActive
                ? "bg-white border-[1.5px] border-blue-800 border-b-2 border-b-white -mb-0.5 z-10"
                : "bg-slate-200 border border-slate-300 border-b-0 hover:bg-slate-300",
            ].join(" ")}
          >
            <span
              className={`${ms.badge} text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm tracking-wide self-start`}
            >
              {route.method}
            </span>
            <span
              className={`text-[13px] leading-tight ${
                isActive
                  ? "font-semibold text-slate-800"
                  : "font-normal text-slate-500"
              }`}
            >
              {route.label}
            </span>
            <span className="font-mono text-[10.5px] text-slate-400">
              /{route.path.split("/").at(-1)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
