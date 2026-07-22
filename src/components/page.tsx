import { useEffect, useRef, useState } from "react";
import { Routers, ROUTES, METHOD_STYLES } from "../routes";
import { Card } from "./card";
import { Dashboard } from "./dashboard"; // 1. Importe o componente do seu Dashboard
import { AccessibilityMenu } from "./accessibilityMenu";
import type { GetMode } from "../types";

function computeGetMode(routeId: string): GetMode {
  if (routeId === "get-vacinacao-todos") return "todos";
  if (routeId === "get-vacinacao-filtros") return "filtros";
  return "id";
}

export default function Page() {
  const [activeId, setActiveId] = useState<string>(ROUTES[0].id);
  const panelRef = useRef<HTMLElement | null>(null);

  const activeRoute = ROUTES.find((r) => r.id === activeId)!;
  const activeStyle = METHOD_STYLES[activeRoute.method] || {
    bg: "bg-slate-100",
    border: "border-slate-300",
    badge: "bg-slate-500",
    text: "text-slate-700"
  };
  const panelId = `panel-${activeId}`;
  const tabId = `tab-${activeId}`;

  useEffect(() => {
    panelRef.current?.focus();
  }, [activeId]);

  return (
    <>
       {/* CABECALHO */}
      <div
        className="h-1"
        style={{
          background: "linear-gradient(90deg, #1351B4 60%, #168821 100%)",
        }}
      />
        {/* HEADER */}
      <header
        className="h-16 flex items-center gap-5 px-6"
        style={{ background: "#1351B4" }}
        role="banner"
        aria-label="Cabeçalho institucional"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded flex items-center justify-center flex-shrink-0">
            <img
              src="/logo.png"
              alt="ImuniData Logo"
              className="h-8 w-auto"
            />
          </div>

          <div className="w-px h-8 bg-white/25" />
          <div>
            <p className="text-[10px] text-white/80 uppercase tracking-widest font-medium">
              Ministério da Saúde
            </p>
            <p className="text-[15px] text-white uppercase tracking-widest font-medium">
              ImuniData API
            </p>
          </div>
        </div>

        {/* Menu de acessibilidade de cores (daltonismo) */}
        <AccessibilityMenu />
      </header>

      <main className="max-w-5xl mx-auto px-5 py-7" aria-label="Conteúdo principal da API ImuniData">
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          Seção ativa: {activeRoute.label}
        </p>
        {/* TAB BAR */}
        <Routers routes={ROUTES} activeId={activeId} onActiveChange={setActiveId} />
        {/* CONTEUDO */}
        <section
          ref={panelRef}
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabId}
          aria-live="polite"
          tabIndex={-1}
          className="bg-white border-[1.5px] border-blue-800 border-t-0 rounded-b-xl p-7"
          style={{ boxShadow: '0 6px 24px rgba(19, 81, 180, 0.07)' }}
        >
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-200">
            <div
              className={`inline-flex items-center gap-2 ${activeStyle.bg} ${activeStyle.border} border rounded-md px-3 py-1.5`}
            >
              <span
                className={`${activeStyle.badge} text-white text-[10px] font-bold px-2 py-0.5 rounded-sm tracking-wide`}
              >
                {activeRoute.method}
              </span>
              <code className={`font-mono text-[13px] font-medium ${activeStyle.text}`}>
                {activeRoute.path}
              </code>
            </div>
            <span className="text-[13px] text-slate-600">{activeRoute.description}</span>
          </div>

          {/* 2. INTERCEPTADOR DINÂMICO: Se a rota ativa for o dashboard, renderiza ele, senão o Card original */}
          {activeId === "dashboard-vacinacao" ? (
            <Dashboard />
          ) : (
            <Card key={activeId} httpMethod={activeRoute.method} getMode={computeGetMode(activeId)} />
          )}

        </section>
      </main>


    </>
  );
}
