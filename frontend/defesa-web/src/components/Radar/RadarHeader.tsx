import { RadioTower } from 'lucide-react';
import { OperationalPageHeader } from '../Shared/OperationalPageHeader';

interface RadarHeaderProps {
    onRefresh?: () => void;
    loading?: boolean;
}

export default function RadarHeader({
    onRefresh,
    loading = false,
}: RadarHeaderProps) {
    return (
        <OperationalPageHeader
            eyebrow="Defesa Civil de Brusque"
            title="Monitoramento"
            description="Acesse o mapa oficial estadual, as câmeras públicas e o acompanhamento do Rio Itajaí-Mirim."
            icon={<RadioTower size={15} />}
            loading={loading}
            onRefresh={onRefresh}
        />
    );
}