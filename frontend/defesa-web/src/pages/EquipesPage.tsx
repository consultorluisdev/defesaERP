import { useCallback, useEffect, useState } from "react";
import { Plus, Users } from "lucide-react";
import type { Equipe } from "../types/equipe";
import { equipeService } from "../services/equipeService";
import { EquipeFilters } from "../components/Equipes/EquipeFilters";
import { EquipeList } from "../components/Equipes/EquipeList";
import { EquipeForm } from "../components/Equipes/EquipeForm";
import { EquipeDetails } from "../components/Equipes/EquipeDetails";
import { OperationalPageHeader } from "../components/Shared/OperationalPageHeader";

interface EquipeFiltersValues {
    search: string;
    status: string;
    tipo: string;
}

export function EquipePage() {
    const [equipes, setEquipes] = useState<Equipe[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [filtros, setFiltros] = useState<EquipeFiltersValues>({
        search: "",
        status: "",
        tipo: "",
    });
    const [selecionada, setSelecionada] = useState<Equipe | null>(null);
    const [showForm, setShowForm] = useState(false);

    const carregar = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await equipeService.getAll();
            setEquipes(data);
        } catch {
            setError(
                "Erro ao carregar equipes. Verifique se API está rodando.",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void carregar();
    }, [carregar]);

    const handleFilter = (filters: EquipeFiltersValues) => {
        setFiltros(filters);
    };

    const handleClear = () => {
        setFiltros({
            search: "",
            status: "",
            tipo: "",
        });
    };

    const filtradas = equipes.filter((equipe) => {
        const busca = filtros.search.toLowerCase().trim();

        const matchBusca = 
        busca === "" ||
        equipe.nome.toLocaleLowerCase().includes(busca) ||
        equipe.responsavel.toLowerCase().includes(busca);

        const matchStatus = 
        filtros.status === "" ||
        equipe.status === filtros.status;

        const matchTipo = 
        filtros.tipo === "" ||
        equipe.tipo === filtros.tipo;

        return matchBusca && matchStatus && matchTipo;
    });

    return (
        <div className="space-y-6 p-4 sm:p-6">
            <OperationalPageHeader
                eyebrow="Resposta em campo"
                title="Equipes"
                description="Consulte as equipes, sua especialidade e situação operacional."
                icon={<Users size={15} />}
                loading={loading}
                onRefresh={() => void carregar()}
                action={
                    <button
                        type="button"
                        onClick={() => setShowForm(true)}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-cyan-400/15 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/25"
                    >
                        <Plus size={16} />
                        Nova equipe
                    </button>
                }
            />

            <EquipeFilters
            onFilter={handleFilter}
            onClear={handleClear}
            />

            {error && (
                <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="flex h-64 items-center justify-center">
                    <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500" />
                </div>
                ): (
                    <EquipeList
                    equipes={filtradas}
                    onSelect={(id) => {
                        const equipe = equipes.find(
                            (item) => item.id === id,
                        );
                        if(equipe){
                            setSelecionada(equipe)
                        }
                    }}
                />
                )}
                {selecionada &&(
                    <EquipeDetails
                    equipe={selecionada}
                    onClose={() => setSelecionada(null)}
                    />
                )}
                {showForm && (
                    <EquipeForm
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