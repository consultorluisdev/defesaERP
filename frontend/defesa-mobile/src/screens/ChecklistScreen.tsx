import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { ModulePlaceholder } from '../components/ui/ModulePlaceholder';
import type { AppStackNavigationProp } from '../navigation/types';

export function ChecklistScreen() {
  const nav = useNavigation<AppStackNavigationProp>();
  return (
    <ModulePlaceholder
      module="checklist"
      title="Checklist"
      subtitle="Procedimentos de campo"
      message="Execute procedimentos de campo com padronização."
      upcoming={[
        'Checklists de vistoria',
        'Itens de verificação por tipo',
        'Assinatura e conclusão',
      ]}
      onBack={() => nav.goBack()}
    />
  );
}
