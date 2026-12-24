import React from 'react';
import { Alert, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../components/ui/ThemeProvider';
import { Header } from '../components/ui/Header';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { InspectionCard } from '../components/InspectionCard';
import { DEMO_INSPECTIONS } from '../data/demo';
import type { AppTabNavigationProp } from '../navigation/types';

export function InspectionsScreen() {
  const t = useTheme();
  const nav = useNavigation<AppTabNavigationProp<'Inspections'>>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header
        title="Vistorias"
        subtitle="Dados de demonstração"
        showNotification
        onNotificationPress={() => Alert.alert('Notificações', 'Em breve.')}
      />
      <FlatList
        data={DEMO_INSPECTIONS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        renderItem={({ item }) => (
          <InspectionCard
            item={item}
            onPress={() => nav.navigate('InspectionDetails', { id: item.id })}
          />
        )}
        ListEmptyComponent={
          <Card>
            <EmptyState
              title="Nenhuma vistoria"
              message="As vistorias atribuídas a você aparecerão aqui."
            />
          </Card>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 100, gap: 12 },
});
