import {
  BellRing,
  ClipboardCheck,
  FileBarChart,
  Users,
  MapPin,
  type LucideIcon,
} from 'lucide-react-native';

export type ModuleKey =
  | 'occurrences'
  | 'alerts'
  | 'reports'
  | 'checklist'
  | 'team';

export interface ModuleIconConfig {
  icon: LucideIcon;
  label: string;
  description: string;
  colorKey: 'error' | 'warning' | 'info' | 'success' | 'primary';
}

export const MODULE_ICONS: Record<ModuleKey, ModuleIconConfig> = {
  occurrences: {
    icon: MapPin,
    label: 'Ocorrências',
    description: 'Registrar e acompanhar ocorrências',
    colorKey: 'error',
  },
  alerts: {
    icon: BellRing,
    label: 'Alertas',
    description: 'Monitorar avisos e situações de risco',
    colorKey: 'warning',
  },
  reports: {
    icon: FileBarChart,
    label: 'Relatórios',
    description: 'Consultar indicadores operacionais',
    colorKey: 'info',
  },
  checklist: {
    icon: ClipboardCheck,
    label: 'Checklist',
    description: 'Executar procedimentos de campo',
    colorKey: 'success',
  },
  team: {
    icon: Users,
    label: 'Equipes',
    description: 'Consultar equipes e integrantes',
    colorKey: 'primary',
  },
};
