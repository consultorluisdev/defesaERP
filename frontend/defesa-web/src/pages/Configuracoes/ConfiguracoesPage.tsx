import { BellRing, Building2, MonitorCog, Save, Settings2, ShieldCheck } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { ConfiguracaoGeralSection } from '../../components/Configuracoes/ConfiguracaoGeral';
import { ConfiguracaoNotificacoesSection } from '../../components/Configuracoes/ConfiguracaoNotificacoes';
import { ConfiguracaoSegurancaSection } from '../../components/Configuracoes/ConfiguracaoSeguranca';
import { ConfiguracaoSistemaSection } from '../../components/Configuracoes/ConfiguracaoSistema';
import { StatCard } from '../../components/Dashboard/StatCard';
import { OperationalPageHeader } from '../../components/Shared/OperationalPageHeader';
import { configuracaoService } from '../../services/configuracaoService';
import type { Configuracoes } from '../../types/configuracao';

export function ConfiguracoesPage() {
  const [config, setConfig] = useState<Configuracoes | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState('');
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setLoading(true);
    setErro(null);
    try {
      setConfig(await configuracaoService.obterConfiguracoes());
    } catch (error) {
      console.error('Erro ao carregar configurações.', error);
      setErro('Não foi possível carregar as configurações.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  const salvar = async () => {
    if (!config) return;
    setSalvando(true);
    setErro(null);
    setFeedback('');
    try {
      await configuracaoService.salvarConfiguracoes(config);
      setFeedback('Configurações salvas com sucesso!');
      setTimeout(() => setFeedback(''), 3000);
    } catch (error) {
      console.error('Erro ao salvar configurações.', error);
      setErro('Não foi possível salvar as configurações.');
    } finally {
      setSalvando(false);
    }
  };

  const canaisAtivos = config
    ? [config.notificacoes.email, config.notificacoes.push, config.notificacoes.sms].filter(
        Boolean,
      ).length
    : 0;

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <OperationalPageHeader
        eyebrow="Preferências do sistema"
        title="Configurações"
        description="Ajuste as preferências gerais, notificações e segurança do sistema."
        icon={<Settings2 size={15} />}
        loading={loading || salvando}
        onRefresh={() => void carregar()}
        action={
          <button
            type="button"
            onClick={() => void salvar()}
            disabled={!config || salvando || loading}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-cyan-400/15 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/25 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={16} /> {salvando ? 'Salvando...' : 'Salvar alterações'}
          </button>
        }
      />

      {feedback && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-300"
        >
          {feedback}
        </div>
      )}
      {erro && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300"
        >
          {erro}
        </div>
      )}

      {config ? (
        <>
          <section aria-label="Resumo das configurações" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Unidade"
              value={config.geral.cidade}
              subtitle={config.geral.nomeInstituicao}
              icon={<Building2 size={20} />}
              color="blue"
            />
            <StatCard
              title="Canais de notificação"
              value={`${canaisAtivos} de 3`}
              subtitle="Canais habilitados"
              icon={<BellRing size={20} />}
              color="purple"
            />
            <StatCard
              title="Autenticação em dois fatores"
              value={config.seguranca.doisFatores ? 'Ativa' : 'Inativa'}
              subtitle="Proteção adicional de acesso"
              icon={<ShieldCheck size={20} />}
              color={config.seguranca.doisFatores ? 'green' : 'orange'}
            />
            <StatCard
              title="Versão do sistema"
              value={`v${config.sistema.versaoSistema}`}
              subtitle={`Tema ${config.sistema.tema}`}
              icon={<MonitorCog size={20} />}
              color="yellow"
            />
          </section>

          <nav
            aria-label="Seções de configuração"
            className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            {[
              ['config-geral', 'Perfil institucional'],
              ['config-notificacoes', 'Notificações'],
              ['config-seguranca', 'Segurança e acesso'],
              ['config-sistema', 'Preferências do sistema'],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-cyan-50 hover:text-cyan-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:text-slate-300 dark:hover:bg-cyan-950/40 dark:hover:text-cyan-200"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="grid items-start gap-5 xl:grid-cols-2">
            <ConfiguracaoGeralSection
              dados={config.geral}
              onChange={(geral) => setConfig({ ...config, geral })}
            />
            <ConfiguracaoNotificacoesSection
              dados={config.notificacoes}
              onChange={(notificacoes) => setConfig({ ...config, notificacoes })}
            />
            <ConfiguracaoSegurancaSection
              dados={config.seguranca}
              onChange={(seguranca) => setConfig({ ...config, seguranca })}
            />
            <ConfiguracaoSistemaSection
              dados={config.sistema}
              onChange={(sistema) => setConfig({ ...config, sistema })}
            />
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          {loading ? 'Carregando configurações...' : 'As configurações não estão disponíveis.'}
        </div>
      )}
    </div>
  );
}
