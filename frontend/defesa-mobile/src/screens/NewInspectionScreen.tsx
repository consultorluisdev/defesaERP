import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../components/ui/ThemeProvider';
import { Header } from '../components/ui/Header';
import { Card } from '../components/ui/Card';
import { ProgressSteps } from '../components/ui/ProgressSteps';

export function NewInspectionScreen() {
  const t = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header title="Nova Vistoria" subtitle="Preencha os dados da ocorrência" />
      <ScrollView contentContainerStyle={styles.content}>
        <ProgressSteps steps={['Dados', 'Endereço', 'Fotos', 'Revisão']} current={0} />
        <Card>
          <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold, fontSize: 16 }}>
            Formulário em construção
          </Text>
          <Text style={{ color: t.colors.textMuted, marginTop: 6, fontFamily: t.typography.fontFamily.base }}>
            Em breve: seleção do tipo de ocorrência, endereço, fotos e envio para a central.
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 100, gap: 16 },
});
