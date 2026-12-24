import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../components/ui/ThemeProvider';
import { Header } from '../components/ui/Header';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { ThemeSelector } from '../components/ui/ThemeSelector';
import { APP_TAGLINE } from '../config/app';

export function ProfileScreen() {
  const t = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header title="Perfil" />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <View style={styles.userRow}>
            <Avatar name="Usuário" size={56} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: t.colors.text, fontSize: 18, fontFamily: t.typography.fontFamily.bold }}>Usuário</Text>
              <Text style={{ color: t.colors.textMuted, marginTop: 2, fontFamily: t.typography.fontFamily.base }}>{APP_TAGLINE}</Text>
            </View>
          </View>
        </Card>

        <Card>
          <Text style={{ color: t.colors.textMuted, fontSize: 12, fontFamily: t.typography.fontFamily.bold, letterSpacing: 0.8, marginBottom: 10 }}>
            TEMA
          </Text>
          <ThemeSelector />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 100, gap: 16 },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
