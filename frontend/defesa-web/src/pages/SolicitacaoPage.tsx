import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ClipboardList } from 'lucide-react';
import { SolicitacaoFilters } from '../components/Solicitacoes/SolicitacaoFilters';
import { SolicitacaoList } from '../components/Solicitacoes/SolicitacaoList';
import { SolicitacaoForm } from '../components/Solicitacoes/SolicitacaoForm';
import { SolicitacaoDetails } from '../components/Solicitacoes/SolicitacaoDetails';
import { solicitacaoService } from '../services/solicitacaoService';
import {
    CreateSolicitacaoDto,
    Solicitacao,
} from '../types/solicitacao';
import { OperationalPageHeader } from '../components/Shared/OperationalPageHeader';

const SolicitacaoPage: React.FC = () => {
    const [solicitacoes, setSolicitacoes] = useState<Solicitacao[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [busca, setBusca] = useState('');
    const [tipo, setTipo] = useState('');
    const [status, setStatus] = useState('');
    const [prioridade, setPrioridade] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [selectedSolicitacao, setSelectedSolicitacao] =
        useState<Solicitacao | null>(null);

    const carregarSolicitacoes = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await solicitacaoService.getAll();
            setSolicitacoes(data);
        } catch {
            setError('Não foi possível carregar as solicitações.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void carregarSolicitacoes();
    }, [carregarSolicitacoes]);

    const solicitacoesFiltradas = useMemo(() => {
        const termo = busca.trim().toLowerCase();

        return solicitacoes.filter((solicitacao) => {
            const correspondeBusca =
                !termo ||
                solicitacao.protocolo.toLowerCase().includes(termo) ||
                solicitacao.solicitante.toLowerCase().includes(termo) ||
                solicitacao.endereco.toLowerCase().includes(termo);

            const correspondeTipo =
                !tipo || solicitacao.tipo === tipo;

            const correspondeStatus =
                !status || solicitacao.status === status;

            const correspondePrioridade =
                !prioridade || solicitacao.prioridade === prioridade;

            return (
                correspondeBusca &&
                correspondeTipo &&
                correspondeStatus &&
                correspondePrioridade
            );
        });
    }, [solicitacoes, busca, tipo, status, prioridade]);

    const handleCreate = async (data: CreateSolicitacaoDto) => {
        try {
            setSaving(true);
            setError(null);

            await solicitacaoService.create(data);

            setShowForm(false);
            await carregarSolicitacoes();
        } catch {
            setError('Não foi possível criar a solicitação.');
        } finally {
            setSaving(false);
        }
    };

    const handleSelect = (id: number) => {
        setSelectedSolicitacao(
            solicitacoes.find((solicitacao) => solicitacao.id === id) ?? null
        );
    };

    const handleLimparFiltros = () => {
        setBusca('');
        setTipo('');
        setStatus('');
        setPrioridade('');
    };

    return (
        <div className='space-y-6 p-4 text-gray-900 sm:p-6 dark:text-gray-100'>
            <div className='mx-auto max-w-7xl'>
                <OperationalPageHeader
                    eyebrow='Registro de demandas'
                    title='Solicitações'
                    description='Acompanhe pedidos recebidos, filtre prioridades e registre novas solicitações.'
                    icon={<ClipboardList size={15} />}
                    loading={loading}
                    onRefresh={() => void carregarSolicitacoes()}
                    action={
                        <button
                            type='button'
                            onClick={() => {
                                setError(null);
                                setShowForm(true);
                            }}
                            className='inline-flex items-center gap-2 rounded-xl border border-white/20 bg-cyan-400/15 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/25'
                        >
                            + Nova solicitação
                        </button>
                    }
                />

                {error && (
                    <div className='mb-6 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300'>
                        <span>{error}</span>

                        <button
                            type='button'
                            onClick={carregarSolicitacoes}
                            className='font-medium text-red-700 underline hover:text-red-900 dark:text-red-200 dark:hover:text-white'
                        >
                            Tentar novamente
                        </button>
                    </div>
                )}

                <SolicitacaoFilters
                    busca={busca}
                    tipo={tipo}
                    status={status}
                    prioridade={prioridade}
                    onBuscaChange={setBusca}
                    onTipoChange={setTipo}
                    onStatusChange={setStatus}
                    onPrioridadeChange={setPrioridade}
                    onLimpar={handleLimparFiltros}
                />

                {loading ? (
                    <div className='flex h-64 items-center justify-center'>
                        <div className='h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500' />
                    </div>
                ) : (
                    <>
                        <p className='mb-4 text-sm text-gray-600 dark:text-gray-400'>
                            {solicitacoesFiltradas.length}{' '}
                            {solicitacoesFiltradas.length === 1
                                ? 'solicitação encontrada'
                                : 'solicitações encontradas'}
                        </p>

                        <SolicitacaoList
                            solicitacoes={solicitacoesFiltradas}
                            onSelect={handleSelect}
                        />
                    </>
                )}
            </div>

            {showForm && (
                <SolicitacaoForm
                    onSubmit={handleCreate}
                    onCancel={() => setShowForm(false)}
                    loading={saving}
                    error={error}
                />
            )}

            {selectedSolicitacao && (
                <SolicitacaoDetails
                    solicitacao={selectedSolicitacao}
                    onClose={() => setSelectedSolicitacao(null)}
                />
            )}
        </div>
    );
};

export default SolicitacaoPage;
