// src/components/Avatar.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "@src/theme";

type Props = {
  initials: string;
  size?: number; // width & height
  borderWidth?: number;
  borderColor?: string;
  backgroundColor?: string;
  textColor?: string;
  style?: object;
  innerTextStyle?: object;
};

export default function Avatar({
  initials,
  size = 44,
  borderWidth = 0,
  borderColor,
  backgroundColor,
  textColor,
  style,
  innerTextStyle,
}: Props) {
  const computedBorderColor = borderColor ?? "transparent";
  const computedBg = backgroundColor ?? COLORS.lightGray;
  const computedText = textColor ?? COLORS.textMuted;

  const fontSize = Math.round(size / 2.4);

  return (
    <View
      style={[
        styles.root,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth,
          borderColor: computedBorderColor,
          backgroundColor: computedBg,
        },
        style,
      ]}
    >
      <Text
        style={[styles.text, { fontSize, color: computedText }, innerTextStyle]}
      >
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontWeight: "700",
  },
});
