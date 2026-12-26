import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { ModulePlaceholder } from '../components/ui/ModulePlaceholder';
import type { AppStackNavigationProp } from '../navigation/types';

export function AlertsScreen() {
  const nav = useNavigation<AppStackNavigationProp>();
  return (
    <ModulePlaceholder
      module="alerts"
      title="Alertas"
      subtitle="Avisos e situações de risco"
      message="Acompanhe avisos e situações de risco da região."
      upcoming={[
        'Receber alertas de risco',
        'Ver avisos ativos da região',
        'Confirmar leitura dos avisos',
      ]}
      onBack={() => nav.goBack()}
    />
  );
}
