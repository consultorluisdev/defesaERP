import { Bot, FileText, Send, ShieldCheck } from 'lucide-react';

export function DocumentadorAssistentePanel() {
  return (
    <section className="overflow-hidden rounded-2xl border border-cyan-200 bg-white dark:border-cyan-900/60 dark:bg-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 dark:border-slate-800">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
            <Bot size={20} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Assistente de documentação
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Espaço preparado para apoiar a criação e revisão de documentos.
            </p>
          </div>
        </div>
        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-900/50 dark:text-amber-200">
          Agente Rust pendente
        </span>
      </header>

      <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(240px,0.7fr)]">
        <div>
          <label htmlFor="documentador-instrucao" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            O que você gostaria de documentar?
          </label>
          <textarea
            id="documentador-instrucao"
            disabled
            placeholder="A caixa de instruções será ativada quando o agente Rust estiver integrado."
            className="mt-2 min-h-28 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-500 placeholder:text-slate-400 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-950/50 dark:text-slate-400"
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Nenhum conteúdo será gerado até a conexão do agente.
            </p>
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white opacity-50"
            >
              <Send size={15} />
              Preparar rascunho
            </button>
          </div>
        </div>

        <aside className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
            Fluxo planejado
          </h3>
          <ul className="mt-3 space-y-3">
            <li className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <FileText size={16} className="mt-0.5 shrink-0 text-cyan-700 dark:text-cyan-300" />
              Preparar um rascunho com base no contexto informado.
            </li>
            <li className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-cyan-700 dark:text-cyan-300" />
              Permitir revisão humana antes de salvar ou compartilhar.
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
