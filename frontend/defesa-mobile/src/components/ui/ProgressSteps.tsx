import React from "react";
import { Text, View } from "react-native";
import { useTheme } from "./ThemeProvider";

export function ProgressSteps({ steps, current }: { steps: string[]; current: number }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 8 }}>
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <React.Fragment key={s}>
            <View style={{ alignItems: 'center' }}>
              <View style={{
                width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
                backgroundColor: done ? t.colors.success : active ? t.colors.primary : t.colors.muted,
              }}>
                <Text style={{ color: '#fff', fontSize: 11, fontFamily: t.typography.fontFamily.bold }}>{i + 1}</Text>
              </View>
              <Text style={{ fontSize: 10, color: active ? t.colors.primary : t.colors.textMuted, marginTop: 4, fontFamily: t.typography.fontFamily.medium }}>{s}</Text>
            </View>
            {i < steps.length - 1 ? (
              <View style={{ flex: 1, height: 2, marginTop: 11, marginHorizontal: 4, backgroundColor: done ? t.colors.success : t.colors.border }} />
            ) : null}
          </React.Fragment>
        );
      })}
    </View>
  );
}
