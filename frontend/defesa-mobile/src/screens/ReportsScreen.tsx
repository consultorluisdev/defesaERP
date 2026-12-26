import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { ModulePlaceholder } from '../components/ui/ModulePlaceholder';
import type { AppStackNavigationProp } from '../navigation/types';

export function ReportsScreen() {
  const nav = useNavigation<AppStackNavigationProp>();
  return (
    <ModulePlaceholder
      module="reports"
      title="Relatórios"
      subtitle="Indicadores operacionais"
      message="Consulte indicadores e relatórios operacionais."
      upcoming={[
        'Indicadores do período',
        'Relatórios por tipo de ocorrência',
        'Exportar e compartilhar dados',
      ]}
      onBack={() => nav.goBack()}
    />
  );
}
