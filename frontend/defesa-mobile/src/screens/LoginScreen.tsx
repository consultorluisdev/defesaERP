import React, { useState } from 'react';
import {
  Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View, useWindowDimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Lock, User, UserRound, Eye, EyeOff } from 'lucide-react-native';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { GoogleIcon } from '../components/ui/BrandIcons';
import { useTheme } from '../components/ui/ThemeProvider';
import type { RootStackParamList } from '../navigation/types';

export function LoginScreen() {
  const t = useTheme();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { height } = useWindowDimensions();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setLoading(true);
    // DEMO: simula autenticação. Substituir pela chamada real à API.
    setTimeout(() => { setLoading(false); nav.replace('Main'); }, 600);
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.colors.background }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 32 }} keyboardShouldPersistTaps="handled">
          <View style={{ alignItems: 'center', marginTop: height * 0.05 }}>
            <Text style={{ color: t.colors.text, fontSize: 28, fontFamily: t.typography.fontFamily.extrabold, letterSpacing: 1 }}>
              DEFESA<Text style={{ color: t.colors.primary }}>MOBILE</Text>
            </Text>
            <Text style={{ color: t.colors.textMuted, fontSize: 15, marginTop: 4, fontFamily: t.typography.fontFamily.base }}>
              Defesa Civil de Brusque - SC
            </Text>
          </View>

          <View style={[styles.card, { marginTop: height * 0.06, backgroundColor: t.colors.card, borderColor: t.colors.border, ...t.shadows.lg }]}>
            <Input
              label="Usuário"
              placeholder="Digite seu usuário"
              value={user}
              onChangeText={setUser}
              autoCapitalize="none"
              leftIcon={<User size={18} color={t.colors.textMuted} />}
            />
            <View style={{ height: 12 }} />
            <Input
              label="Senha"
              placeholder="Digite sua senha"
              value={pass}
              onChangeText={setPass}
              secureTextEntry={!show}
              leftIcon={<Lock size={18} color={t.colors.textMuted} />}
              rightIcon={
                <Pressable onPress={() => setShow((s) => !s)}>
                  {show ? <EyeOff size={18} color={t.colors.textMuted} /> : <Eye size={18} color={t.colors.textMuted} />}
                </Pressable>
              }
            />

            <View style={styles.rememberRow}>
              <Switch
                value={remember}
                onValueChange={setRemember}
                trackColor={{ false: '#CBD5E1', true: t.colors.primary }}
                thumbColor="#fff"
              />
              <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.semibold }}>Lembrar-me</Text>
            </View>

            <Button title="Entrar" onPress={onSubmit} loading={loading} fullWidth size="lg" />

            <Pressable
              style={{ marginTop: 16, alignItems: 'center' }}
              onPress={() => Alert.alert('Recuperação de senha', 'Em breve.')}
              accessibilityRole="button"
            >
              <Text style={{ color: t.colors.primary, fontFamily: t.typography.fontFamily.bold }}>Esqueci minha senha</Text>
            </Pressable>

            <View style={styles.dividerRow}>
              <View style={[styles.dividerLine, { backgroundColor: t.colors.border }]} />
              <Text style={{ color: t.colors.textMuted, fontFamily: t.typography.fontFamily.medium, fontSize: 12 }}>
                ou entre com
              </Text>
              <View style={[styles.dividerLine, { backgroundColor: t.colors.border }]} />
            </View>

            <View style={{ gap: 10 }}>
              <Pressable
                style={({ pressed }) => [styles.socialBtn, styles.googleBtn, pressed && styles.pressed]}
                onPress={() =>
                  Alert.alert('Entrar com Google', 'Em breve. A integração com o Google será feita em uma próxima etapa.')
                }
                accessibilityRole="button"
                accessibilityLabel="Entrar com Google"
              >
                <GoogleIcon size={20} />
                <Text style={{ color: '#1F1F1F', fontFamily: t.typography.fontFamily.semibold, fontSize: 15 }}>
                  Entrar com Google
                </Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [styles.socialBtn, styles.govBtn, pressed && styles.pressed]}
                onPress={() =>
                  Alert.alert('Entrar com gov.br', 'Em breve. A integração com o gov.br será feita em uma próxima etapa.')
                }
                accessibilityRole="button"
                accessibilityLabel="Entrar com gov.br"
              >
                <UserRound size={20} color="#FFFFFF" />
                <Text style={{ color: '#FFFFFF', fontFamily: t.typography.fontFamily.semibold, fontSize: 15 }}>
                  Entrar com gov.br
                </Text>
              </Pressable>
            </View>
          </View>

          <Text style={{ textAlign: 'center', color: t.colors.textMuted, marginTop: 24, fontSize: 12, fontFamily: t.typography.fontFamily.base }}>
            Versão 1.0.0
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 24,
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
  },
  rememberRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 16 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20, marginBottom: 12 },
  dividerLine: { flex: 1, height: 1 },
  socialBtn: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  googleBtn: { backgroundColor: '#FFFFFF', borderColor: '#DADCE0' },
  govBtn: { backgroundColor: '#1351B4', borderColor: '#1351B4' },
  pressed: { opacity: 0.85 },
});
