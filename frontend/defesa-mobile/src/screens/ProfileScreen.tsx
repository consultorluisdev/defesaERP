import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { LogOut } from 'lucide-react-native';
import { useTheme } from '../components/ui/ThemeProvider';
import { Header } from '../components/ui/Header';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { ThemeSelector } from '../components/ui/ThemeSelector';
import type { MainTabParamList } from '../navigation/types';

export function ProfileScreen() {
  const t = useTheme();
  const nav = useNavigation<BottomTabNavigationProp<MainTabParamList, 'Profile'>>();

  function logout() {
    nav.getParent()?.reset({ index: 0, routes: [{ name: 'Login' }] });
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header title="Perfil" />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <View style={styles.userRow}>
            <Avatar name="Vistoriador" size={56} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: t.colors.text, fontSize: 18, fontFamily: t.typography.fontFamily.bold }}>
                Vistoriador
              </Text>
              <Text style={{ color: t.colors.textMuted, marginTop: 2, fontFamily: t.typography.fontFamily.base }}>
                Defesa Civil de Brusque - SC
              </Text>
            </View>
          </View>
        </Card>

        <Card>
          <Text
            style={{
              color: t.colors.textMuted,
              fontSize: 12,
              fontFamily: t.typography.fontFamily.bold,
              letterSpacing: 0.8,
              marginBottom: 10,
            }}
          >
            TEMA
          </Text>
          <ThemeSelector />
        </Card>

        <Button
          title="Sair"
          variant="ghost"
          fullWidth
          leftIcon={<LogOut size={18} color={t.colors.primary} />}
          onPress={logout}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 100, gap: 16 },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
