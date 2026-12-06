import { useEffect, useState } from "react";
import { Ocorrencia, OcorrenciaHistorico, StatusOcorrencia } from "../../types/ocorrencia";
import { ocorrenciaService } from "../../services/ocorrenciaService";
import { X } from "lucide-react";

interface Props {
    ocorrencia: Ocorrencia;
    onClose: () => void;
    onChangeStatus: (id: number, status: StatusOcorrencia) => void;
}

const NEXT_STATUS: Record<StatusOcorrencia, StatusOcorrencia[]> = {
    Aberta: ["Em Andamento", "Concluída"],
    "Em Andamento": ["Concluída", "Cancelada"],
    Concluída: [],
    Cancelada: [],
};

export function OcorrenciaDetails({ ocorrencia: o, onClose, onChangeStatus }: Props) {
    const [historico, setHistorico] = useState<OcorrenciaHistorico[]>([]);
    const [historicoLoading, setHistoricoLoading] = useState(true);
    const [historicoError, setHistoricoError] = useState("");

    useEffect(() => {
        let ativo = true;
        setHistoricoLoading(true);
        setHistoricoError("");

        ocorrenciaService.historico(o.id)
            .then((itens) => {
                if (ativo) setHistorico(itens);
            })
            .catch(() => {
                if (ativo) setHistoricoError("Não foi possível carregar o histórico.");
            })
            .finally(() => {
                if (ativo) setHistoricoLoading(false);
            });

        return () => {
            ativo = false;
        };
    }, [o.id]);

    const nomesCampos: Record<string, string> = {
        tipoOcorrencia: "Tipo",
        descricao: "Descrição",
        dataHora: "Data da ocorrência",
        cidade: "Cidade",
        bairro: "Bairro",
        endereco: "Endereço",
        latitude: "Latitude",
        longitude: "Longitude",
        status: "Status",
        prioridade: "Prioridade",
        responsavel: "Responsável",
        telefoneSolicitante: "Telefone do solicitante",
        nomeSolicitante: "Solicitante",
        observacoes: "Observações",
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-white border border-gray-200 rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 dark:bg-gray-900 dark:border-gray-700">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h2 className="text-base font-bold text-gray-900 dark:text-gray-100">{o.numeroProtocolo}</h2>
                        <p className="text-xs text-gray-500">{o.endereco} - {o.bairro}, {o.cidade}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-200 flex-shrink-0 ml-4"
                    >
                        <X size={18} />
                    </button>
                </div>

                <p className="text-sm text-gray-300 mb-4">{o.descricao}</p>

                <div className="grid grid-cols-2 gap-3 text-xs text-gray-400 mb-5">
                    <div>Tipo: <span className="text-gray-200">{o.tipoOcorrencia}</span></div>
                    <div>Prioridade: <span className="text-gray-200">{o.prioridade}</span></div>
                    <div>Solicitante: <span className="text-gray-200">{o.nomeSolicitante ?? "Não informado"}</span></div>
                    <div>Responsável: <span className="text-gray-200">{o.responsavel ?? "Não atribuído"}</span></div>
                    <div>Status: <span className="text-gray-200">{o.status}</span></div>
                    <div>Data: <span className="text-gray-200">{new Date(o.dataHora).toLocaleString("pt-BR")}</span></div>
                </div>

                {o.observacoes && (
                    <div className="text-xs text-gray-400 mb-4">
                        <span className="font-medium">Observações:</span> {o.observacoes}
                    </div>
                )}

                <section className="mb-5 border-t border-gray-200 pt-4 dark:border-gray-700">
                    <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
                        Histórico de alterações
                    </h3>
                    {historicoLoading ? (
                        <p className="text-xs text-gray-500">Carregando histórico...</p>
                    ) : historicoError ? (
                        <p role="alert" className="text-xs text-red-600 dark:text-red-400">{historicoError}</p>
                    ) : historico.length === 0 ? (
                        <p className="text-xs text-gray-500">Nenhum registro de histórico.</p>
                    ) : (
                        <ol className="max-h-56 space-y-3 overflow-y-auto">
                            {historico.map((evento) => (
                                <li key={evento.id} className="rounded-lg bg-gray-50 p-3 dark:bg-gray-800/70">
                                    <div className="flex flex-wrap justify-between gap-1">
                                        <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                                            {evento.acao}
                                        </span>
                                        <time className="text-[11px] text-gray-500">
                                            {new Date(evento.dataHoraUtc).toLocaleString("pt-BR")}
                                        </time>
                                    </div>
                                    <p className="mt-1 text-[11px] text-gray-500">Por {evento.usuario}</p>
                                    <ul className="mt-2 space-y-1">
                                        {Object.entries(evento.alteracoes).map(([campo, valores]) => (
                                            <li key={campo} className="break-words text-xs text-gray-600 dark:text-gray-300">
                                                <span className="font-medium">{nomesCampos[campo] ?? campo}:</span>{" "}
                                                {valores.antes ?? "—"} → {valores.depois ?? "—"}
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ol>
                    )}
                </section>

                {NEXT_STATUS[o.status].length > 0 && (
                    <div className="flex gap-2">
                        {NEXT_STATUS[o.status].map((s) => (
                            <button
                                key={s}
                                onClick={() => onChangeStatus(o.id, s)}
                                className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-amber-500 rounded-lg py-2 text-xs font-semibold text-gray-200"
                            >
                                Marcar como {s}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
