// src/components/MasterHeader.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Avatar from "./Avatar";
import { COLORS, SPACING } from "@src/theme";

export default function MasterHeader({
  masterName,
}: {
  masterName?: string | null;
}) {
  const initials = masterName
    ? masterName
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "--";

  return (
    <View style={styles.row}>
      {/* Avatar with green ring like Figma */}
      <Avatar
        initials={initials}
        size={40}
        borderWidth={1.5}
        borderColor={"#2EBE9A"} // same green used previously
        backgroundColor={COLORS.white}
        textColor={"#2EBE9A"}
      />

      <Text style={styles.text}>Master: {masterName ?? "—"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.l,
  },
  text: {
    marginLeft: SPACING.m,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
});
