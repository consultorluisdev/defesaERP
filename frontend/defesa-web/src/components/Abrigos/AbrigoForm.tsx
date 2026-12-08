import { MapPin, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AbrigoMap } from "./AbrigoMap";
import type { Abrigo, CreateAbrigoDto } from "../../types/abrigo";

interface Props {
  abrigos: Abrigo[];
  onClose: () => void;
  onSubmit: (dados: CreateAbrigoDto) => Promise<void>;
  isSaving: boolean;
  submitError: string | null;
}

export function AbrigoForm({ abrigos, onClose, onSubmit, isSaving, submitError }: Props) {
  const [nome, setNome] = useState("");
  const [capacidade, setCapacidade] = useState("");
  const [disponivel, setDisponivel] = useState(true);
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedCapacity = Number(capacidade);
    if (
      !nome.trim() ||
      !Number.isInteger(parsedCapacity) ||
      parsedCapacity < 1 ||
      parsedCapacity > 10000
    ) {
      setValidationError("Informe o nome e uma capacidade inteira entre 1 e 10.000 pessoas.");
      return;
    }
    if (!position) {
      setValidationError("Clique no mapa para marcar a localização do abrigo.");
      return;
    }

    setValidationError(null);
    await onSubmit({
      nome: nome.trim(),
      capacidade: parsedCapacity,
      disponivel,
      latitude: position[0],
      longitude: position[1],
    });
  };

  const inputClassName =
    "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white";

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSaving) onClose();
      }}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="abrigo-form-title"
        onSubmit={(event) => void handleSubmit(event)}
        className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-300">
              Cadastro operacional
            </p>
            <h2 id="abrigo-form-title" className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              Cadastrar abrigo
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Informe a capacidade e marque a posição no mapa de Brusque.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Fechar cadastro"
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Nome do abrigo
              <input
                autoFocus
                required
                maxLength={100}
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                placeholder="Ex.: Ginásio Municipal"
                className={inputClassName}
              />
            </label>

            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Capacidade (pessoas)
              <input
                type="number"
                min={1}
                max={10000}
                step={1}
                required
                value={capacidade}
                onChange={(event) => setCapacidade(event.target.value)}
                placeholder="Ex.: 120"
                className={inputClassName}
              />
            </label>

            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Situação
              <select
                value={disponivel ? "available" : "unavailable"}
                onChange={(event) => setDisponivel(event.target.value === "available")}
                className={inputClassName}
              >
                <option value="available">Disponível</option>
                <option value="unavailable">Indisponível</option>
              </select>
            </label>

            <div className="rounded-xl border border-cyan-100 bg-cyan-50/70 p-3.5 dark:border-cyan-900/50 dark:bg-cyan-950/20">
              <div className="flex items-start gap-2.5">
                <MapPin size={17} className="mt-0.5 shrink-0 text-cyan-700 dark:text-cyan-300" />
                <div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                    Localização do abrigo
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
                    {position
                      ? `${position[0].toFixed(6)}, ${position[1].toFixed(6)}`
                      : "Clique no mapa para marcar a localização."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              Localização no mapa <span className="text-rose-500">*</span>
            </p>
            <AbrigoMap
              abrigos={abrigos}
              selectedPosition={position}
              onPositionSelect={setPosition}
              heightClassName="h-[260px] sm:h-[320px]"
            />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Clique no mapa para posicionar o marcador do novo abrigo.
            </p>
          </div>
        </div>

        {(validationError || submitError) && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-rose-50 px-3.5 py-3 text-sm text-rose-700 dark:bg-rose-950/30 dark:text-rose-300"
          >
            {validationError || submitError}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            {isSaving ? "Salvando..." : "Salvar abrigo"}
          </button>
        </div>
      </form>
    </div>
  );
}
