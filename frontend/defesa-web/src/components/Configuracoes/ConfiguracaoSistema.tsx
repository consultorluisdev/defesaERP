import { MonitorCog } from 'lucide-react';
import { ConfiguracaoSection, ConfiguracaoToggle } from './ConfiguracaoSection';
import type { ConfiguracaoSistema } from '../../types/configuracao';

interface Props {
  dados: ConfiguracaoSistema;
  onChange: (d: ConfiguracaoSistema) => void;
}

export function ConfiguracaoSistemaSection({ dados, onChange }: Props) {
  const cls =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100';
  const label = 'grid gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400';

  return (
    <ConfiguracaoSection
      id="config-sistema"
      title="Preferências do sistema"
      description="Personalize a aparência e as rotinas automáticas."
      icon={<MonitorCog size={20} />}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Tema
          <select
            className={cls}
            value={dados.tema}
            onChange={(e) =>
              onChange({ ...dados, tema: e.target.value as ConfiguracaoSistema['tema'] })
            }
          >
            <option value="claro">Claro</option>
            <option value="escuro">Escuro</option>
            <option value="sistema">Sistema</option>
          </select>
        </label>
        <label className={label}>
          Densidade da interface
          <select
            className={cls}
            value={dados.densidade}
            onChange={(e) =>
              onChange({ ...dados, densidade: e.target.value as ConfiguracaoSistema['densidade'] })
            }
          >
            <option value="compacta">Compacta</option>
            <option value="padrao">Padrão</option>
            <option value="confortavel">Confortável</option>
          </select>
        </label>
      </div>
      <ConfiguracaoToggle
        title="Backup automático"
        description="Manter cópias de segurança conforme a rotina do sistema."
        checked={dados.backupAutomatico}
        onChange={(backupAutomatico) => onChange({ ...dados, backupAutomatico })}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-950">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
          Versão instalada
        </span>
        <span className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:border-cyan-900 dark:bg-cyan-950/50 dark:text-cyan-200">
          v{dados.versaoSistema}
        </span>
      </div>
    </ConfiguracaoSection>
  );
}
