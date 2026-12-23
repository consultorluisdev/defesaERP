import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '../components/ui/ThemeProvider';
import { Header } from '../components/ui/Header';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'InspectionDetails'>;

export function InspectionDetailsScreen({ route }: Props) {
  const t = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header title="Detalhes da Vistoria" subtitle={`Protocolo #${route.params.id}`} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <Badge label="Em andamento" tone="warning" />
          <Text style={{ color: t.colors.text, fontSize: 18, fontFamily: t.typography.fontFamily.bold, marginTop: 10 }}>
            Risco de deslizamento
          </Text>
          <Text style={{ color: t.colors.textMuted, marginTop: 6, fontFamily: t.typography.fontFamily.base }}>
            Rua Hermínio Pavel, 266 — Santa Luzia, Brusque/SC
          </Text>
        </Card>
        <Card>
          <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold }}>Detalhes</Text>
          <Text style={{ color: t.colors.textMuted, marginTop: 6, fontFamily: t.typography.fontFamily.base }}>
            Tela de detalhes em construção. Em breve: fotos, histórico, checklist e assinatura.
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 100, gap: 16 },
});
