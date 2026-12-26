import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AlertTriangle } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../components/ui/ThemeProvider';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ModuleCard } from '../components/ui/ModuleCard';
import { InspectionCard } from '../components/InspectionCard';
import type { AppTabNavigationProp } from '../navigation/types';
import { DEMO_INSPECTIONS } from '../data/demo';

export function HomeScreen() {
  const t = useTheme();
  const nav = useNavigation<AppTabNavigationProp<'Home'>>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={{ color: t.colors.text, fontSize: 22, fontFamily: t.typography.fontFamily.extrabold }}>
            DEFESA<Text style={{ color: t.colors.primary }}>MOBILE</Text>
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Pressable
              style={[styles.iconBtn, { backgroundColor: t.colors.card }]}
              onPress={() => Alert.alert('Notificações', 'Em breve.')}
              accessibilityRole="button"
              accessibilityLabel="Notificações"
            >
              <AlertTriangle size={18} color={t.colors.text} />
            </Pressable>
            <Avatar name="Vistoriador" size={36} />
          </View>
        </View>

        {/* Saudação */}
        <View style={{ paddingHorizontal: 20, marginTop: 4 }}>
          <Text style={{ color: t.colors.text, fontSize: 22, fontFamily: t.typography.fontFamily.extrabold }}>
            Olá, Vistoriador 👋
          </Text>
          <Text style={{ color: t.colors.textMuted, fontSize: 14, marginTop: 2, fontFamily: t.typography.fontFamily.base }}>
            Bom dia!
          </Text>
          <View style={{ marginTop: 8 }}>
            <Badge label="Dados de demonstração" tone="info" />
          </View>
        </View>

        {/* Cards de resumo */}
        <View style={styles.cardsRow}>
          <SummaryCard label="Pendentes" value="3" bg="#B45309" />
          <SummaryCard label="Em execução" value="1" bg="#1D4ED8" />
          <SummaryCard label="Concluídas" value="12" bg="#15803D" />
        </View>

        {/* Módulos operacionais */}
        <View style={styles.modulesSection}>
          <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold, fontSize: 18 }}>
            Módulos operacionais
          </Text>

          <View style={styles.modulesRow}>
            <View style={styles.modulesCol}>
              <ModuleCard module="occurrences" onPress={() => nav.navigate('Occurrences')} />
            </View>
            <View style={styles.modulesCol}>
              <ModuleCard module="alerts" onPress={() => nav.navigate('Alerts')} />
            </View>
          </View>

          <View style={styles.modulesRow}>
            <View style={styles.modulesCol}>
              <ModuleCard module="reports" onPress={() => nav.navigate('Reports')} />
            </View>
            <View style={styles.modulesCol}>
              <ModuleCard module="checklist" onPress={() => nav.navigate('Checklist')} />
            </View>
          </View>

          <View style={styles.modulesRow}>
            <View style={styles.modulesCol}>
              <ModuleCard module="team" onPress={() => nav.navigate('Team')} />
            </View>
            <View style={styles.modulesCol} />
          </View>
        </View>

        {/* Minhas Vistorias + Ver todas */}
        <View style={styles.sectionHeader}>
          <Text style={{ color: t.colors.text, fontSize: 16, fontFamily: t.typography.fontFamily.extrabold }}>
            Minhas Vistorias
          </Text>
          <Pressable onPress={() => nav.navigate('Inspections')} accessibilityRole="button">
            <Text style={{ color: t.colors.primary, fontFamily: t.typography.fontFamily.bold, fontSize: 13 }}>
              Ver todas
            </Text>
          </Pressable>
        </View>

        {/* Próximas Vistorias */}
        <Text
          style={{
            color: t.colors.text,
            fontSize: 16,
            fontFamily: t.typography.fontFamily.extrabold,
            paddingHorizontal: 20,
            marginTop: 18,
          }}
        >
          Próximas Vistorias
        </Text>

        <View style={{ paddingHorizontal: 20, paddingTop: 12, gap: 10 }}>
          {DEMO_INSPECTIONS.map((item) => (
            <InspectionCard
              key={item.id}
              item={item}
              onPress={() => nav.navigate('InspectionDetails', { id: item.id })}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SummaryCard({ label, value, bg }: { label: string; value: string; bg: string }) {
  const t = useTheme();
  return (
    <View style={[styles.summaryCard, { backgroundColor: bg }]}>
      <Text style={{ color: '#fff', fontSize: 26, fontFamily: t.typography.fontFamily.extrabold }}>{value}</Text>
      <Text style={{ color: '#fff', fontSize: 12, fontFamily: t.typography.fontFamily.semibold, marginTop: 2 }}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  iconBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  cardsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, marginTop: 18 },
  summaryCard: { flex: 1, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 12 },
  modulesSection: { paddingHorizontal: 20, marginTop: 24, gap: 12 },
  modulesRow: { flexDirection: 'row', gap: 12 },
  modulesCol: { flex: 1 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 24,
  },
});
