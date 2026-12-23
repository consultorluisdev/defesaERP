import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../components/ui/ThemeProvider';
import { Header } from '../components/ui/Header';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';

export function InspectionsScreen() {
  const t = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header title="Vistorias" subtitle="Todas as vistorias atribuídas" showNotification />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <EmptyState
            title="Nenhuma vistoria"
            message="As vistorias atribuídas a você aparecerão aqui."
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 100, gap: 12 },
});
