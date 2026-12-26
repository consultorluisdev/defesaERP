import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../components/ui/ThemeProvider';
import { Header } from '../components/ui/Header';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import type { AppStackNavigationProp } from '../navigation/types';

export function AlertsScreen() {
  const t = useTheme();
  const nav = useNavigation<AppStackNavigationProp>();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header title="Alertas" subtitle="Avisos e situações de risco" onBack={() => nav.goBack()} />
      <Card style={styles.content}>
        <EmptyState
          title="Alertas em breve"
          message="Aqui vão aparecer os alertas e avisos de risco da região."
        />
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, margin: 20, justifyContent: 'center' },
});
