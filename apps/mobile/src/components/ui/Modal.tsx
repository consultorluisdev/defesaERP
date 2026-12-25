import React, { ReactNode } from "react";
import { Modal as RNModal, Pressable, View } from "react-native";
import { useTheme } from "./ThemeProvider";

export function Modal({ visible, onClose, children }: { visible: boolean; onClose: () => void; children: ReactNode }) {
  const t = useTheme();
  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 }} onPress={onClose}>
        {children}
      </Pressable>
    </RNModal>
  )
}
