import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from './ThemeProvider';
import { Header } from './Header';
import { Card } from './Card';
import { MODULE_ICONS, type ModuleKey } from '../../design-system/icons';

interface Props {
  module: ModuleKey;
  title: string;
  subtitle: string;
  message: string;
  upcoming: readonly string[];
  onBack: () => void;
}

export function ModulePlaceholder({ module, title, subtitle, message, upcoming, onBack }: Props) {
  const t = useTheme();
  const config = MODULE_ICONS[module];
  const Icon = config.icon;
  const color = t.colors[config.colorKey];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['top']}>
      <Header title={title} subtitle={subtitle} onBack={onBack} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <View style={styles.topRow}>
            <View style={[styles.iconWrap, { backgroundColor: `${color}18` }]}>
              <Icon size={24} color={color} />
            </View>
            <View style={styles.titleWrap}>
              <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold, fontSize: 16 }}>
                Em breve
              </Text>
              <Text
                style={{
                  color: t.colors.textMuted,
                  fontFamily: t.typography.fontFamily.base,
                  fontSize: 12,
                  marginTop: 2,
                }}
              >
                Módulo em desenvolvimento
              </Text>
            </View>
          </View>
          <Text
            style={{
              color: t.colors.textMuted,
              fontFamily: t.typography.fontFamily.base,
              fontSize: 14,
              lineHeight: 20,
              marginTop: 12,
            }}
          >
            {message}
          </Text>
        </Card>

        <Card>
          <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold, fontSize: 14 }}>
            O que vem por aqui
          </Text>
          <View style={{ marginTop: 10, gap: 8 }}>
            {upcoming.map((item) => (
              <View key={item} style={styles.itemRow}>
                <View style={[styles.dot, { backgroundColor: color }]} />
                <Text
                  style={{
                    color: t.colors.textMuted,
                    fontFamily: t.typography.fontFamily.medium,
                    fontSize: 13,
                    lineHeight: 18,
                    flex: 1,
                  }}
                >
                  {item}
                </Text>
              </View>
            ))}
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40, gap: 12 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconWrap: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  titleWrap: { flex: 1 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  dot: { width: 6, height: 6, borderRadius: 3, marginTop: 6 },
});
