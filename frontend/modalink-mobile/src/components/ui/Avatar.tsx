import React from "react";
import { Image, View, Text } from 'react-native';
import { useTheme } from "./ThemeProvider";

export function Avatar({ uri, name, size = 40 }: { uri?: string; name?: string; size?: number }) {
  const t = useTheme();
  if (uri) return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />
  const initial = (name ?? '?').trim().charAt(0).toUpperCase();

  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: t.colors.primary, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontFamily: t.typography.fontFamily.bold, fontSize: size * 0.4 }}>{initial}</Text>
    </View>
  )
}
