import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../components/ui/ThemeProvider';
import { Header } from '../components/ui/Header';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';

export function MapScreen() {
  const t = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header title="Mapa" subtitle="Ocorrências na região" />
      <Card style={styles.map}>
        <EmptyState
          title="Mapa em breve"
          message="Aqui vai aparecer o mapa com as ocorrências da Defesa Civil."
        />
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1, margin: 20, marginBottom: 100, justifyContent: 'center' },
});
