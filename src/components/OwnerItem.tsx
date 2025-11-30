// src/components/OwnerItem.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import StarOutline from "@icons/star-outline.svg";
import StarFilled from "@icons/star-filled.svg";
import NavRight from "@icons/nav-arrow-right.svg";
import Avatar from "./Avatar";
import { Owner } from "@src/types/owner";
import { COLORS, SPACING } from "@src/theme";

type Props = {
  owner: Owner;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onMakeMaster: (id: string) => void;
  onPress: (id: string) => void;
};

export default function OwnerItem({
  owner,
  isFavorite,
  onToggleFavorite,
  onMakeMaster,
  onPress,
}: Props) {
  const initials = (owner.name || "")
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() => onPress(owner.id)}
    >
      <View style={styles.row}>
        <Avatar
          initials={initials}
          size={44}
          borderWidth={1.35}
          borderColor={"rgba(255,255,255,0.3)"} // #FFF 30%
          backgroundColor={"rgba(0,0,0,0.2)"} // #000 20%
          textColor={"#FFFFFF"}
        />

        <View style={{ flex: 1, marginLeft: SPACING.m }}>
          <Text style={styles.name}>{owner.name}</Text>
        </View>

        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation?.();
            onToggleFavorite(owner.id);
          }}
          accessibilityLabel="favorite-button"
          style={{ marginRight: SPACING.s }}
        >
          {isFavorite ? (
            <StarFilled width={24} height={24} />
          ) : (
            <StarOutline width={24} height={24} />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation?.();
            onMakeMaster(owner.id);
          }}
          accessibilityLabel="make-master-inline"
        >
          <NavRight width={24} height={24} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: SPACING.l,
    marginVertical: SPACING.s,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: SPACING.m,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  row: { flexDirection: "row", alignItems: "center" },
  name: { fontSize: 16, fontWeight: "600", color: COLORS.textPrimary },
});
