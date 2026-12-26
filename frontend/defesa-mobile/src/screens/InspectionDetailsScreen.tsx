import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '../components/ui/ThemeProvider';
import { Header } from '../components/ui/Header';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { PRIORITY_META } from '../components/InspectionCard';
import { getDemoInspection } from '../data/demo';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'InspectionDetails'>;

export function InspectionDetailsScreen({ route, navigation }: Props) {
  const t = useTheme();
  const item = getDemoInspection(route.params.id);

  if (!item) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
        <Header
          title="Detalhes da Vistoria"
          subtitle={`Protocolo #${route.params.id}`}
          onBack={() => navigation.goBack()}
        />
        <View style={styles.content}>
          <Card>
            <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold }}>
              Vistoria não encontrada
            </Text>
            <Text style={{ color: t.colors.textMuted, marginTop: 6, fontFamily: t.typography.fontFamily.base }}>
              O registro solicitado não está disponível nos dados de demonstração.
            </Text>
          </Card>
        </View>
      </SafeAreaView>
    );
  }

  const meta = PRIORITY_META[item.priority];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header
        title="Detalhes da Vistoria"
        subtitle={`Protocolo #${item.id}`}
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Badge label={item.priority} tone={meta.tone} />
            <Badge label="Dados de demonstração" tone="info" />
          </View>
          <Text
            style={{
              color: t.colors.text,
              fontSize: 18,
              fontFamily: t.typography.fontFamily.bold,
              marginTop: 10,
            }}
          >
            {item.title}
          </Text>
          <Text style={{ color: t.colors.textMuted, marginTop: 6, fontFamily: t.typography.fontFamily.base }}>
            {item.address}
          </Text>
          <Text style={{ color: t.colors.textMuted, marginTop: 8, fontFamily: t.typography.fontFamily.semibold }}>
            Horário: {item.time}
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
