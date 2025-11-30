// src/screens/OwnerDetail.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ArrowLeft from "@icons/arrow-left.svg";
import StarOutline from "@icons/star-outline.svg";
import StarFilled from "@icons/star-filled.svg";
import NavRight from "@icons/nav-arrow-right.svg";
import Avatar from "@components/Avatar";
import { fetchOwner, setMaster } from "@src/api/client";
import useFavorites from "@src/hooks/useFavorites";
import { Owner, Cat } from "@src/types/owner";
import { COLORS, SPACING } from "@src/theme";
import MasterHeader from "@src/components/MasterHeader";
import useMaster from "@src/hooks/useMaster";

export default function OwnerDetail({ route, navigation }: any) {
  const { id } = route.params;
  const [owner, setOwner] = useState<Owner | null>(null);
  const { isFavorite, toggle } = useFavorites();
  const { makeMaster, masterName, ready: masterReady } = useMaster();

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchOwner(id);
        setOwner(res);
      } catch (e) {
        console.warn(e);
      }
    })();
  }, [id]);

  async function handleMakeMaster() {
    if (!owner) return;
    try {
      await makeMaster(owner.id); // call context helper - will call API + refresh
      Alert.alert("Success", `${owner.name} is now master`);
    } catch (e) {
      console.warn(e);
      Alert.alert("Error", "Could not set master");
    }
  }

  if (!owner)
    return (
      <SafeAreaView
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <Text>Loading...</Text>
      </SafeAreaView>
    );

  // derive first / last name (simple split)
  const parts = (owner.name || "").split(" ");
  const firstName = parts[0] ?? "";
  const lastName = parts.slice(1).join(" ") ?? "";

  const initials = (owner.name || "")
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <SafeAreaView style={styles.screen}>
      {/* Top row: back + master badge */}
      <View style={styles.topRow}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backWrap}
        >
          <ArrowLeft width={24} height={24} />
        </TouchableOpacity>

        <MasterHeader masterName={masterName ?? null} />
      </View>

      {/* Owner Card label (outside) */}
      <Text style={styles.sectionLabel}>Owner Card</Text>

      {/* Owner detail card */}
      <View style={styles.ownerCard}>
        <View style={styles.ownerRow}>
          <Avatar
            initials={initials}
            size={56}
            borderWidth={1.35}
            borderColor={"rgba(255,255,255,0.3)"} // #FFF 30%
            backgroundColor={"rgba(0,0,0,0.2)"} // #000 20%
            textColor={"#FFFFFF"}
          />

          <View style={{ marginLeft: SPACING.l, flex: 1 }}>
            <Text style={styles.fieldLabel}>First Name</Text>
            <Text style={styles.fieldValue}>{firstName}</Text>

            <View style={{ height: SPACING.s }} />

            <Text style={styles.fieldLabel}>Last Name</Text>
            <Text style={styles.fieldValue}>{lastName}</Text>
          </View>

          <View style={{ flex: 0.05 }} />

          <TouchableOpacity
            onPress={() => toggle(owner.id)}
            style={{ marginLeft: SPACING.m }}
          >
            {isFavorite(owner.id) ? (
              <StarFilled width={28} height={28} />
            ) : (
              <StarOutline width={28} height={28} />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Cats label */}
      <Text style={styles.sectionLabel}>Cats</Text>

      <FlatList
        data={owner.cats || []}
        keyExtractor={(c: Cat) => c.id}
        renderItem={({ item }) => (
          <View style={styles.catCard}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <View>
                <Text style={styles.catName}>{item.name}</Text>
                <Text style={styles.catMeta}>Age: {item.age ?? "-"}</Text>
              </View>
              <NavRight width={24} height={24} />
            </View>
          </View>
        )}
        contentContainerStyle={{
          paddingBottom: 240,
          paddingTop: SPACING.s,
        }}
        ListEmptyComponent={
          <Text style={{ color: COLORS.textMuted, padding: SPACING.m }}>
            No cats
          </Text>
        }
      />

      {/* Make Master button with requested margins */}
      <View style={styles.sticky}>
        <TouchableOpacity style={styles.masterBtn} onPress={handleMakeMaster}>
          <Text style={styles.masterBtnText}>Make Master</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.l,
    marginVertical: SPACING.l,
  },
  backWrap: { paddingRight: SPACING.m },
  masterRow: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: SPACING.s,
  },
  masterAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: "#2EBE9A",
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  masterInitials: { color: "#2EBE9A", fontWeight: "700" },
  masterText: {
    marginLeft: SPACING.m,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  sectionLabel: {
    color: "#A1AFC3",
    marginLeft: SPACING.l,
    marginTop: SPACING.m,
    marginBottom: SPACING.s,
    fontSize: 13,
    fontWeight: "600",
  },

  ownerCard: {
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.l,
    paddingHorizontal: 14,
    paddingVertical: 16,
    borderRadius: 12,
    // subtle shadow
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  ownerRow: { flexDirection: "row", alignItems: "center" },

  // Avatar inside owner card (56x56) with border & semi-transparent colors
  avatarWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.35,
    borderColor: "rgba(255,255,255,0.3)", // #FFF 30%
    backgroundColor: "rgba(0,0,0,0.2)", // #000 20%
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInnerText: { color: "#FFFFFF", fontWeight: "700" },

  fieldLabel: {
    color: "#A1AFC3",
    fontSize: 12,
    fontWeight: "400",
  },
  fieldValue: {
    color: "#404040",
    fontSize: 14,
    fontWeight: "400",
    marginTop: 4,
  },

  catCard: {
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.l,
    marginBottom: SPACING.s,
    paddingHorizontal: 16,
    paddingVertical: 17.5,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  catName: { color: "#404040", fontWeight: "700" },
  catMeta: { color: COLORS.textMuted, marginTop: 6 },
  chev: { color: COLORS.textMuted },

  sticky: {
    position: "absolute",
    left: 54,
    right: 54,
    bottom: 50,
  },
  masterBtn: {
    backgroundColor: "#2EBE9A",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  masterBtnText: {
    color: COLORS.card,
    fontWeight: "700",
  },
});
