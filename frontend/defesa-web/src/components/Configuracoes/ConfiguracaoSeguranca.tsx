import { ShieldCheck } from 'lucide-react';
import { ConfiguracaoSection, ConfiguracaoToggle } from './ConfiguracaoSection';
import type { ConfiguracaoSeguranca } from '../../types/configuracao';

interface Props {
  dados: ConfiguracaoSeguranca;
  onChange: (d: ConfiguracaoSeguranca) => void;
}

export function ConfiguracaoSegurancaSection({ dados, onChange }: Props) {
  const cls =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100';
  const label = 'grid gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400';

  return (
    <ConfiguracaoSection
      id="config-seguranca"
      title="Segurança e acesso"
      description="Controles de autenticação e política de acesso."
      icon={<ShieldCheck size={20} />}
    >
      <div className="space-y-4">
        <ConfiguracaoToggle
          title="Autenticação em dois fatores"
          description="Adiciona uma verificação extra ao entrar no sistema."
          checked={dados.doisFatores}
          onChange={(doisFatores) => onChange({ ...dados, doisFatores })}
        />
        <label className={label}>
          Expiração da sessão (minutos)
          <input
            type="number"
            min="5"
            className={cls}
            value={dados.tempoSessaoMin}
            onChange={(e) => onChange({ ...dados, tempoSessaoMin: Number(e.target.value) })}
          />
        </label>
        <label className={label}>
          Política de senha
          <select
            className={cls}
            value={dados.politicaSenha}
            onChange={(e) =>
              onChange({
                ...dados,
                politicaSenha: e.target.value as ConfiguracaoSeguranca['politicaSenha'],
              })
            }
          >
            <option value="Fraca">Fraca</option>
            <option value="Media">Média</option>
            <option value="Forte">Forte</option>
          </select>
        </label>
      </div>
    </ConfiguracaoSection>
  );
}
