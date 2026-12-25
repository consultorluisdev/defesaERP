import React, { useState } from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View, useWindowDimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Lock, User, Eye, EyeOff } from 'lucide-react-native';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useTheme } from '../components/ui/ThemeProvider';
import { APP_BRAND, APP_TAGLINE, APP_VERSION } from '../config/app';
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
    // DEMO: simula autenticação. Na integração real, use algo como:
    // const res = await api.post<{ token: string }>('/auth/login', { user, pass }, { auth: false });
    // await setToken(res.token);
    setTimeout(() => { setLoading(false); nav.replace('Main'); }, 600);
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.colors.background }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 32 }} keyboardShouldPersistTaps="handled">
          <View style={{ alignItems: 'center', marginTop: height * 0.08 }}>
            <Text style={{ color: t.colors.text, fontSize: 28, fontFamily: t.typography.fontFamily.extrabold, letterSpacing: 1 }}>
              {APP_BRAND.left}<Text style={{ color: t.colors.primary }}>{APP_BRAND.right}</Text>
            </Text>
            <Text style={{ color: t.colors.textMuted, fontSize: 15, marginTop: 4, fontFamily: t.typography.fontFamily.base }}>
              {APP_TAGLINE}
            </Text>
          </View>

          <View style={[styles.card, { marginTop: height * 0.12, backgroundColor: t.colors.card, borderColor: t.colors.border, ...t.shadows.lg }]}>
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
                <Pressable onPress={() => setShow((s) => !s)} accessibilityLabel={show ? 'Ocultar senha' : 'Mostrar senha'}>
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

            <Pressable style={{ marginTop: 16, alignItems: 'center' }}>
              <Text style={{ color: t.colors.primary, fontFamily: t.typography.fontFamily.bold }}>Esqueci minha senha</Text>
            </Pressable>
          </View>

          <Text style={{ textAlign: 'center', color: t.colors.textMuted, marginTop: 24, fontSize: 12, fontFamily: t.typography.fontFamily.base }}>
            Versão {APP_VERSION}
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
});
