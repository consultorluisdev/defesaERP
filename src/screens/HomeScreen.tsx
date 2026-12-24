import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AlertTriangle, CheckCircle2, Clock, MapPin } from 'lucide-react-native';
import { useTheme } from '../components/ui/ThemeProvider';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { APP_BRAND } from '../config/app';

type Priority = 'ALTA' | 'MÉDIA' | 'BAIXA';

interface ListItem {
  id: string;
  priority: Priority;
  title: string;
  address: string;
  time: string;
}

// Dados de exemplo — substitua pela resposta da API.
const MOCK_ITEMS: ListItem[] = [
  { id: '1', priority: 'ALTA', title: 'Item de exemplo 1', address: 'Rua Exemplo, 123\nCentro - Cidade/UF', time: '13:38' },
  { id: '2', priority: 'MÉDIA', title: 'Item de exemplo 2', address: 'Av. Principal, 456\nBairro - Cidade/UF', time: '11:20' },
  { id: '3', priority: 'BAIXA', title: 'Item de exemplo 3', address: 'Rua Secundária, 789\nSanta Rita - Cidade/UF', time: '09:45' },
];

const PRIORITY_STYLE: Record<Priority, { bg: string; icon: React.ComponentType<{ size?: number; color?: string }> }> = {
  ALTA:  { bg: '#EF4444', icon: AlertTriangle },
  MÉDIA: { bg: '#F59E0B', icon: Clock },
  BAIXA: { bg: '#22C55E', icon: CheckCircle2 },
};

export function HomeScreen() {
  const t = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={{ color: t.colors.text, fontSize: 22, fontFamily: t.typography.fontFamily.extrabold }}>
            {APP_BRAND.left}<Text style={{ color: t.colors.primary }}>{APP_BRAND.right}</Text>
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Pressable style={[styles.iconBtn, { backgroundColor: t.colors.card }]} accessibilityLabel="Notificações">
              <AlertTriangle size={18} color={t.colors.text} />
            </Pressable>
            <Avatar name="Usuário" size={36} />
          </View>
        </View>

        {/* Saudação */}
        <View style={{ paddingHorizontal: 20, marginTop: 4 }}>
          <Text style={{ color: t.colors.text, fontSize: 22, fontFamily: t.typography.fontFamily.extrabold }}>Olá, Usuário 👋</Text>
          <Text style={{ color: t.colors.textMuted, fontSize: 14, marginTop: 2, fontFamily: t.typography.fontFamily.base }}>Bom dia!</Text>
        </View>

        {/* Cards de resumo */}
        <View style={styles.cardsRow}>
          <SummaryCard label="Pendentes" value="3" bg="#B45309" />
          <SummaryCard label="Em andamento" value="1" bg="#1D4ED8" />
          <SummaryCard label="Concluídos" value="12" bg="#15803D" />
        </View>

        {/* Seção + Ver todos */}
        <View style={styles.sectionHeader}>
          <Text style={{ color: t.colors.text, fontSize: 16, fontFamily: t.typography.fontFamily.extrabold }}>Minhas Atividades</Text>
          <Pressable>
            <Text style={{ color: t.colors.primary, fontFamily: t.typography.fontFamily.bold, fontSize: 13 }}>Ver todos</Text>
          </Pressable>
        </View>

        {/* Lista */}
        <Text style={{ color: t.colors.text, fontSize: 16, fontFamily: t.typography.fontFamily.extrabold, paddingHorizontal: 20, marginTop: 18 }}>
          Próximos Itens
        </Text>

        <View style={{ paddingHorizontal: 20, paddingTop: 12, gap: 10 }}>
          {MOCK_ITEMS.map((item) => (
            <ListItemCard key={item.id} item={item} />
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
      <Text style={{ color: '#fff', fontSize: 12, fontFamily: t.typography.fontFamily.semibold, marginTop: 2 }}>{label}</Text>
    </View>
  );
}

function ListItemCard({ item }: { item: ListItem }) {
  const t = useTheme();
  const { bg, icon: Icon } = PRIORITY_STYLE[item.priority];
  return (
    <View style={[styles.itemCard, { backgroundColor: t.colors.card, borderColor: t.colors.border }]}>
      <View style={[styles.priorityIcon, { backgroundColor: bg }]}>
        <Icon size={18} color="#fff" />
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Badge label={item.priority} tone={
          item.priority === 'ALTA' ? 'error'
          : item.priority === 'MÉDIA' ? 'warning'
          : 'success'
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
