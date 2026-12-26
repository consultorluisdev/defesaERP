import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../components/ui/ThemeProvider';
import { Header } from '../components/ui/Header';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import type { AppStackNavigationProp } from '../navigation/types';

export function OccurrencesScreen() {
  const t = useTheme();
  const nav = useNavigation<AppStackNavigationProp>();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header title="Ocorrências" subtitle="Registro e acompanhamento" onBack={() => nav.goBack()} />
      <Card style={styles.content}>
        <EmptyState
          title="Ocorrências em breve"
          message="Aqui você vai registrar e acompanhar as ocorrências da Defesa Civil."
        />
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, margin: 20, justifyContent: 'center' },
});
