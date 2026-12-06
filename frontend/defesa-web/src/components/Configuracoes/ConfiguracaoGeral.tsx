import { Building2 } from 'lucide-react';
import { ConfiguracaoSection } from './ConfiguracaoSection';
import type { ConfiguracaoGeral } from '../../types/configuracao';

interface Props {
  dados: ConfiguracaoGeral;
  onChange: (d: ConfiguracaoGeral) => void;
}

export function ConfiguracaoGeralSection({ dados, onChange }: Props) {
  const set = <K extends keyof ConfiguracaoGeral>(k: K, v: ConfiguracaoGeral[K]) =>
    onChange({ ...dados, [k]: v });
  const cls =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100';
  const label = 'grid gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400';

  return (
    <ConfiguracaoSection
      id="config-geral"
      title="Perfil institucional"
      description="Identificação e localização da unidade responsável."
      icon={<Building2 size={20} />}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={`${label} sm:col-span-2`}>
          Nome da instituição
          <input
            className={cls}
            value={dados.nomeInstituicao}
            onChange={(e) => set('nomeInstituicao', e.target.value)}
          />
        </label>
        <label className={label}>
          Cidade
          <input
            className={cls}
            value={dados.cidade}
            onChange={(e) => set('cidade', e.target.value)}
          />
        </label>
        <label className={label}>
          Fuso horário
          <input
            className={cls}
            value={dados.fusoHorario}
            onChange={(e) => set('fusoHorario', e.target.value)}
          />
        </label>
        <label className={label}>
          Idioma
          <input
            className={cls}
            value={dados.idioma}
            onChange={(e) => set('idioma', e.target.value)}
          />
        </label>
      </div>
    </ConfiguracaoSection>
  );
}
