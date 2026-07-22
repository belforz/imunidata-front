import { useEffect, useRef, useState } from "react";
import { Eye, Check } from "lucide-react";
import { Icons } from "../ui/icons";

/**
 * Menu de acessibilidade visual (WCAG).
 *
 * Aplica filtros de CORREÇÃO de cor (daltonização) ao documento inteiro, para
 * cada tipo de deficiência. Diferente de uma simulação (que mostraria como o
 * daltônico enxerga e pioraria a leitura para ele), a daltonização redistribui
 * a informação de cor perdida para canais que a pessoa consegue perceber.
 *
 * Para acromatopsia aplica-se escala de cinza: como não há cor perceptível, o
 * modo garante que tudo continue distinguível por luminância, forma e texto.
 *
 * As matrizes são derivadas de C = I + E·(I − S), onde S é a matriz de
 * simulação do tipo de daltonismo e E redistribui o erro de cor.
 */

export type VisionMode =
  | "normal"
  | "protanopia"
  | "deuteranopia"
  | "tritanopia"
  | "achromatopsia";

const MODES: { id: VisionMode; label: string; hint: string }[] = [
  { id: "normal", label: "Padrão", hint: "Cores originais, sem ajuste" },
  { id: "protanopia", label: "Protanopia / Protanomalia", hint: "Dificuldade com o vermelho" },
  { id: "deuteranopia", label: "Deuteranopia / Deuteranomalia", hint: "Dificuldade com o verde" },
  { id: "tritanopia", label: "Tritanopia / Tritanomalia", hint: "Dificuldade com azul e amarelo" },
  { id: "achromatopsia", label: "Acromatopsia", hint: "Enxerga apenas tons de cinza" },
];

const STORAGE_KEY = "imunidata:vision-mode";

function readStoredMode(): VisionMode {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v && MODES.some((m) => m.id === v)) return v as VisionMode;
  } catch {
    /* localStorage indisponível */
  }
  return "normal";
}

export function AccessibilityMenu() {
  const [mode, setMode] = useState<VisionMode>("normal");
  const [open, setOpen] = useState(false);
  const [liveMessage, setLiveMessage] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  // carrega a preferência salva
  useEffect(() => {
    setMode(readStoredMode());
  }, []);

  // aplica/remove o filtro no documento inteiro e persiste a escolha
  useEffect(() => {
    const root = document.documentElement;
    root.style.filter = mode === "normal" ? "" : `url(#cvd-${mode})`;
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      /* ignore */
    }
    return () => {
      root.style.filter = "";
    };
  }, [mode]);

  // anuncia para leitor de tela qual modo ficou ativo e sua característica
  useEffect(() => {
    const selected = MODES.find((m) => m.id === mode);
    if (!selected) return;
    setLiveMessage(`Modo de visão selecionado: ${selected.label}. ${selected.hint}.`);
  }, [mode]);

  // fecha ao clicar fora ou pressionar Esc
  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = MODES.find((m) => m.id === mode)!;

  return (
    <div ref={containerRef} className="relative ml-auto">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Ajustes de acessibilidade de cores. Modo atual: ${current.label}. ${current.hint}.`}
        className="flex items-center gap-2 rounded-md border border-white/50 bg-white/10 px-3 py-1.5 text-white text-[13px] font-medium hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
      >
        <Icons LucideIcon={Eye} size="16px" color="currentColor" />
        <span className="hidden sm:inline">
          Acessibilidade
          {mode !== "normal" && <span className="text-white/80">: {current.label.split(" ")[0]}</span>}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Modo de visão de cores"
          className="absolute right-0 mt-2 w-72 rounded-lg border border-slate-300 bg-white shadow-lg z-50 overflow-hidden"
        >
          <p className="px-4 pt-3 pb-2 text-[11px] font-bold text-slate-600 uppercase tracking-widest border-b border-slate-200">
            Ajuste de cores para daltonismo
          </p>
          <ul className="py-1">
            {MODES.map((m) => {
              const selected = m.id === mode;
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    aria-label={`${m.label}. ${m.hint}${selected ? ". Selecionado." : ""}`}
                    onClick={() => {
                      setMode(m.id);
                      setOpen(false);
                    }}
                    className={`w-full text-left flex items-start gap-2.5 px-4 py-2.5 hover:bg-slate-100 focus:outline-none focus:bg-slate-100 ${
                      selected ? "bg-blue-50" : ""
                    }`}
                  >
                    <span className="w-4 mt-0.5 flex-shrink-0">
                      {selected && <Icons LucideIcon={Check} size="16px" color="#1e40af" />}
                    </span>
                    <span>
                      <span className={`block text-[13px] ${selected ? "font-semibold text-blue-900" : "font-medium text-slate-800"}`}>
                        {m.label}
                      </span>
                      <span className="block text-[12px] text-slate-600">{m.hint}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </p>

      {/* Filtros SVG de correção de cor (daltonização). aria-hidden e fora de fluxo. */}
      <svg
        aria-hidden="true"
        focusable="false"
        style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      >
        <defs>
          <filter id="cvd-protanopia" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0
                      -0.2549 1.2549 0 0 0
                      0.3031 -0.5451 1.242 0 0
                      0 0 0 1 0"
            />
          </filter>
          <filter id="cvd-deuteranopia" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0
                      -0.4375 1.4375 0 0 0
                      0.2625 -0.5625 1.3 0 0
                      0 0 0 1 0"
            />
          </filter>
          <filter id="cvd-tritanopia" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1.05 -0.3825 0.3325 0 0
                      0 1.2345 -0.2345 0 0
                      0 0 1 0 0
                      0 0 0 1 0"
            />
          </filter>
          <filter id="cvd-achromatopsia" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.299 0.587 0.114 0 0
                      0.299 0.587 0.114 0 0
                      0.299 0.587 0.114 0 0
                      0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
