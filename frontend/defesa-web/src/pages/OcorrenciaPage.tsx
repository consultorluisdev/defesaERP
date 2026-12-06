import { useCallback, useEffect, useState } from "react";
import type { Ocorrencia, OcorrenciaFiltros, StatusOcorrencia } from "../types/ocorrencia";
import { ocorrenciaService } from "../services/ocorrenciaService";
import { OcorrenciaFilters } from "../components/Ocorrencias/OcorrenciaFilters";
import { OcorrenciaList } from "../components/Ocorrencias/OcorrenciaList";
import { OcorrenciaForm } from "../components/Ocorrencias/OcorrenciaForm";
import { OcorrenciaDetails } from "../components/Ocorrencias/OcorrenciaDetails";
import { Plus, AlertTriangle } from "lucide-react";
import { OperationalPageHeader } from "../components/Shared/OperationalPageHeader";

export function OcorrenciaPage() {
    const [ocorrencias, setOcorrencias] = useState<Ocorrencia[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filtros, setFiltros] = useState<OcorrenciaFiltros>({});
    const [showForm, setShowForm] = useState(false);
    const [selecionada, setSelecionada] = useState<Ocorrencia | null>(null);

    const carregar = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await ocorrenciaService.lista();
            setOcorrencias(data);
        } catch {
            setError("Erro ao carregar ocorrências. Verifique se a API está rodando.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void carregar();
    }, [carregar]);

    const filtradas = ocorrencias.filter((o) => {
        const matchStatus = !filtros.status || filtros.status === "Todas" || o.status === filtros.status;
        const matchPrioridade = !filtros.prioridade || filtros.prioridade === "Todas" || o.prioridade === filtros.prioridade;
        const busca = filtros.busca?.toLowerCase() ?? "";
        const matchBusca = busca === "" ||
            o.descricao.toLowerCase().includes(busca) ||
            o.endereco.toLowerCase().includes(busca) ||
            o.numeroProtocolo.toLowerCase().includes(busca) ||
            o.cidade.toLowerCase().includes(busca);
        return matchStatus && matchPrioridade && matchBusca;
    });

    const handleChangeStatus = async (id: number, status: StatusOcorrencia) => {
        const ocorrencia = ocorrencias.find((o) => o.id === id);
        if (!ocorrencia) return;

        setError(null);
        try {
            await ocorrenciaService.atualizar(id, {
                status,
                dataHora: ocorrencia.dataHora,
            });
            await carregar();
            setSelecionada(null);
        } catch {
            setError("Não foi possível alterar o status da ocorrência.");
        }
    };

    return (
        <div className="space-y-6 p-4 sm:p-6">
            <OperationalPageHeader
                eyebrow="Atendimento emergencial"
                title="Ocorrências"
                description="Registre chamados e acompanhe o andamento das situações reportadas."
                icon={<AlertTriangle size={15} />}
                loading={loading}
                onRefresh={() => void carregar()}
                action={
                    <button
                        type="button"
                        onClick={() => setShowForm(true)}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-cyan-400/15 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/25"
                    >
                        <Plus size={16} />
                        Nova ocorrência
                    </button>
                }
            />

            <OcorrenciaFilters filtros={filtros} onChange={setFiltros} />

            {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-4 text-red-400 text-sm">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
                </div>
            ) : (
                <OcorrenciaList ocorrencias={filtradas} onSelect={setSelecionada} />
            )}

            {selecionada && (
                <OcorrenciaDetails
                    ocorrencia={selecionada}
                    onClose={() => setSelecionada(null)}
                    onChangeStatus={handleChangeStatus}
                />
            )}

            {showForm && (
                <OcorrenciaForm
                    onClose={() => setShowForm(false)}
                    onSaved={async () => {
                        setShowForm(false);
                        await carregar();
                    }}
                />
            )}
        </div>
    );
}
