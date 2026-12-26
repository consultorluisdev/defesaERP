import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { ModulePlaceholder } from '../components/ui/ModulePlaceholder';
import type { AppStackNavigationProp } from '../navigation/types';

export function OccurrencesScreen() {
  const nav = useNavigation<AppStackNavigationProp>();
  return (
    <ModulePlaceholder
      module="occurrences"
      title="Ocorrências"
      subtitle="Registro e acompanhamento"
      message="Registre e acompanhe as ocorrências da Defesa Civil em campo."
      upcoming={[
        'Registrar nova ocorrência',
        'Acompanhar status e prioridade',
        'Anexar fotos e localização',
      ]}
      onBack={() => nav.goBack()}
    />
  );
}
