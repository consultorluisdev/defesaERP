import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { ModulePlaceholder } from '../components/ui/ModulePlaceholder';
import type { AppStackNavigationProp } from '../navigation/types';

export function TeamScreen() {
  const nav = useNavigation<AppStackNavigationProp>();
  return (
    <ModulePlaceholder
      module="team"
      title="Equipes"
      subtitle="Equipes e integrantes"
      message="Consulte equipes e integrantes da Defesa Civil."
      upcoming={[
        'Equipes em campo',
        'Integrantes e contatos',
        'Escala de plantão',
      ]}
      onBack={() => nav.goBack()}
    />
  );
}
