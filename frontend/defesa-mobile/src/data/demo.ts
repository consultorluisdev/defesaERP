export type InspectionPriority = 'URGENTE' | 'ALAGAMENTO' | 'DOENÇA';

export interface InspectionItem {
  id: string;
  priority: InspectionPriority;
  title: string;
  address: string;
  time: string;
}

export const DEMO_INSPECTIONS: InspectionItem[] = [
  {
    id: '1',
    priority: 'URGENTE',
    title: 'Risco de deslizamento',
    address: 'Rua Hermínio Pavel, 266\nSanta Luzia - Brusque/SC',
    time: '13:38',
  },
  {
    id: '2',
    priority: 'ALAGAMENTO',
    title: 'Alagamento',
    address: 'Rua Falge Schmidt, Centro\nBrusque/SC',
    time: '11:20',
  },
  {
    id: '3',
    priority: 'DOENÇA',
    title: 'Pessoa doente em via pública',
    address: 'Rua Guilherme Wegner, Santa Rita\nBrusque/SC',
    time: '09:45',
  },
];

export function getDemoInspection(id: string): InspectionItem | undefined {
  return DEMO_INSPECTIONS.find((item) => item.id === id);
}
