import { useEffect, useState } from 'react';
import { AnaliseCards } from '../../components/Analises/AnaliseCards';
import { AnaliseCharts } from '../../components/Analises/AnaliseCharts';
import { AnaliseHeader } from '../../components/Analises/AnaliseHeader';
import { analiseService } from '../../services/analiseService';
import type { AnalisePeriodo, DadosAnalise } from '../../types/analise';

export function AnalisesPage() {
  const [periodo, setPeriodo] = useState<AnalisePeriodo>('30d');
  const [dados, setDados] = useState<DadosAnalise | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ativo = true;
    setLoading(true);
    setErro(null);
    setDados(null);
    void analiseService
      .obter(periodo)
      .then((d) => {
        if (ativo) setDados(d);
      })
      .catch((error: unknown) => {
        console.error('Erro ao carregar análises.', error);
        if (ativo) setErro('Não foi possível carregar as análises deste período.');
      })
      .finally(() => {
        if (ativo) setLoading(false);
      });
    return () => {
      ativo = false;
    };
  }, [periodo]);

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <AnaliseHeader periodo={periodo} onChange={setPeriodo} />
      {erro ? (
        <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300">
          {erro}
        </div>
      ) : loading || !dados ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          Carregando análises...
        </div>
      ) : (
        <>
          <AnaliseCards indicadores={dados.indicadores} />
          <AnaliseCharts
            porTipo={dados.porTipo}
            porCidade={dados.porCidade}
            tendencia={dados.tendencia}
          />
        </>
      )}
    </div>
  );
}
