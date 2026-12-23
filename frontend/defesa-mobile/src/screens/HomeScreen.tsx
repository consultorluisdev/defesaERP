import React from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AlertTriangle, Droplets, Stethoscope, MapPin } from 'lucide-react-native';
import { useTheme } from '../components/ui/ThemeProvider';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';

type Priority = 'URGENTE' | 'ALAGAMENTO' | 'DOENÇA';

interface InspectionItem {
  id: string;
  priority: Priority;
  title: string;
  address: string;
  time: string;
}

const MOCK_INSPECTIONS: InspectionItem[] = [
  { id: '1', priority: 'URGENTE', title: 'Risco de deslizamento', address: 'Rua Hermínio Pavel, 266\nSanta Luzia - Brusque/SC', time: '13:38' },
  { id: '2', priority: 'ALAGAMENTO', title: 'Alagamento', address: 'Rua Falge Schmidt, Centro\nBrusque/SC', time: '11:20' },
  { id: '3', priority: 'DOENÇA', title: 'Doeltzamento em via pública', address: 'Rua Guilherme Wegner, Santa Rita\nBrusque/SC', time: '09:45' },
];

const PRIORITY_STYLE: Record<Priority, { bg: string; icon: React.ComponentType<{ size?: number; color?: string }> }> = {
  URGENTE:    { bg: '#EF4444', icon: AlertTriangle },
  ALAGAMENTO: { bg: '#22C55E', icon: Droplets },
  DOENÇA:     { bg: '#F59E0B', icon: Stethoscope },
};

export function HomeScreen() {
  const t = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={{ color: t.colors.text, fontSize: 22, fontFamily: t.typography.fontFamily.extrabold }}>
            DEFESA<Text style={{ color: t.colors.primary }}>MOBILE</Text>
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Pressable style={[styles.iconBtn, { backgroundColor: t.colors.card }]}>
              <AlertTriangle size={18} color={t.colors.text} />
            </Pressable>
            <Avatar name="Vistoriador" size={36} />
          </View>
        </View>

        {/* Saudação */}
        <View style={{ paddingHorizontal: 20, marginTop: 4 }}>
          <Text style={{ color: t.colors.text, fontSize: 22, fontFamily: t.typography.fontFamily.extrabold }}>Olá, Vistoriador 👋</Text>
          <Text style={{ color: t.colors.textMuted, fontSize: 14, marginTop: 2, fontFamily: t.typography.fontFamily.base }}>Bom dia!</Text>
        </View>

        {/* Cards de resumo */}
        <View style={styles.cardsRow}>
          <SummaryCard label="Pendentes" value="3" bg="#B45309" />
          <SummaryCard label="Em execução" value="1" bg="#1D4ED8" />
          <SummaryCard label="Concluídas" value="12" bg="#15803D" />
        </View>

        {/* Minhas Vistorias + Ver todas */}
        <View style={styles.sectionHeader}>
          <Text style={{ color: t.colors.text, fontSize: 16, fontFamily: t.typography.fontFamily.extrabold }}>Minhas Vistorias</Text>
          <Pressable>
            <Text style={{ color: t.colors.primary, fontFamily: t.typography.fontFamily.bold, fontSize: 13 }}>Ver todas</Text>
          </Pressable>
        </View>

        {/* Próximas Vistorias */}
        <Text style={{ color: t.colors.text, fontSize: 16, fontFamily: t.typography.fontFamily.extrabold, paddingHorizontal: 20, marginTop: 18 }}>
          Próximas Vistorias
        </Text>

        <FlatList
          data={MOCK_INSPECTIONS}
          keyExtractor={(i) => i.id}
          scrollEnabled={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, gap: 10 }}
          renderItem={({ item }) => <InspectionCard item={item} />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function SummaryCard({ label, value, bg }: { label: string; value: string; bg: string }) {
  const t = useTheme();
  return (
    <View style={[styles.summaryCard, { backgroundColor: bg }]}>
      <Text style={{ color: '#fff', fontSize: 26, fontFamily: t.typography.fontFamily.extrabold }}>{value}</Text>
      <Text style={{ color: '#fff', fontSize: 12, fontFamily: t.typography.fontFamily.semibold, marginTop: 2 }}>{label}</Text>
    </View>
  );
}

function InspectionCard({ item }: { item: InspectionItem }) {
  const t = useTheme();
  const { bg, icon: Icon } = PRIORITY_STYLE[item.priority];
  return (
    <View style={[styles.itemCard, { backgroundColor: t.colors.card, borderColor: t.colors.border }]}>
      <View style={[styles.priorityIcon, { backgroundColor: bg }]}>
        <Icon size={18} color="#fff" />
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Badge label={item.priority} tone={
          item.priority === 'URGENTE' ? 'error'
          : item.priority === 'ALAGAMENTO' ? 'success'
          : 'warning'
        } />
        <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold, marginTop: 6 }}>{item.title}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
          <MapPin size={13} color={t.colors.textMuted} />
          <Text style={{ color: t.colors.textMuted, fontSize: 12, marginLeft: 4, flex: 1, fontFamily: t.typography.fontFamily.base }}>{item.address}</Text>
        </View>
      </View>
      <Text style={{ color: t.colors.textMuted, fontSize: 12, fontFamily: t.typography.fontFamily.bold }}>{item.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 8 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  cardsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, marginTop: 18 },
  summaryCard: { flex: 1, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 12 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 22 },
  itemCard: { flexDirection: 'row', alignItems: 'flex-start', borderWidth: 1, borderRadius: 14, padding: 12 },
  priorityIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});
