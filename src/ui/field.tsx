import { useId } from "react";
import type { FieldProps } from "../vite.env";

export function Field({ label, placeholder, type = "text", options, className, value = "", onChange, isVisible = true, required = false }: FieldProps) {
    const fieldId = useId();
    // border-slate-500 garante contraste >= 3:1 do contorno do campo (WCAG 1.4.11);
    // focus visível e forte (ring 2px azul-600) para navegação por teclado (WCAG 2.4.7 / 1.4.11).
    const inputClass = `w-full px-3 py-2 border rounded border-slate-500 text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:ring-2 focus:ring-blue-600 focus:outline-none`;

    if (!isVisible) {
        return null;
    }

    return (
        <div className={`${className} ${isVisible ? "block" : "hidden"}`}>
            <label htmlFor={fieldId} className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                {label}
                {required && (
                    <>
                        {/* asterisco: sinaliza obrigatoriedade sem depender só de cor (WCAG 1.4.1) */}
                        <span className="text-red-700 ml-0.5" aria-hidden="true">*</span>
                        <span className="sr-only"> (campo obrigatório)</span>
                    </>
                )}
            </label>
            {options ? (
                <select id={fieldId} className={inputClass} value={value} onChange={(e) => onChange?.(e.target.value)} aria-required={required}>
                    <option value=""> Selecione </option>
                    {options.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                    ))}
                </select>
            ) : (
                <input
                    id={fieldId}
                    type={type}
                    className={inputClass}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                    aria-required={required}
                    {...(type === "number" ? { min: 0, step: 1, max: 10000 } : {})}
                />
            )}
        </div>
    );
}
