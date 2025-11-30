// src/screens/OwnersList.tsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { fetchOwners, setMaster } from "@src/api/client";
import useFavorites from "@src/hooks/useFavorites";
import OwnerItem from "@components/OwnerItem";
import MasterHeader from "@components/MasterHeader";
import { Owner } from "@src/types/owner";
import { COLORS, SPACING } from "@src/theme";

import DropdownIcon from "@icons/ic_Dropdown.svg";
import useMaster from "@src/hooks/useMaster";

export default function OwnersList({ navigation }: any) {
  const [owners, setOwners] = useState<Owner[]>([]);
  const [loading, setLoading] = useState(false);
  const { masterName, ready: masterReady } = useMaster();

  // only name sorting
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const { isFavorite, toggle } = useFavorites();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchOwners({ limit: 1000 });
      setOwners(res.items || []);
    } catch (e) {
      console.warn(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Animated rotation value for dropdown icon
  const rotate = useMemo(
    () => new Animated.Value(sortOrder === "asc" ? 0 : 1),
    [sortOrder]
  );

  // Update rotation when sortOrder changes
  useEffect(() => {
    Animated.timing(rotate, {
      toValue: sortOrder === "asc" ? 0 : 1,
      duration: 180,
      useNativeDriver: true,
    }).start();
  }, [sortOrder, rotate]);

  // toggle asc/desc
  function toggleSortOrder() {
    setSortOrder((s) => (s === "asc" ? "desc" : "asc"));
  }

  // client-side sort by name only
  const sortedOwners = useMemo(() => {
    const list = (owners || []).slice();
    list.sort((a, b) => {
      const A = (a.name || "").toLowerCase();
      const B = (b.name || "").toLowerCase();
      if (A === B) return 0;
      return sortOrder === "asc" ? (A < B ? -1 : 1) : A > B ? -1 : 1;
    });
    return list;
  }, [owners, sortOrder]);

  async function handleMakeMaster(id: string) {
    try {
      await setMaster(id, true);
      await load();
    } catch (e) {
      console.warn(e);
    }
  }

  function renderItem({ item }: { item: Owner }) {
    return (
      <OwnerItem
        owner={item}
        isFavorite={isFavorite(item.id)}
        onToggleFavorite={() => toggle(item.id)}
        onMakeMaster={handleMakeMaster}
        onPress={(id) => navigation.navigate("OwnerDetail", { id })}
      />
    );
  }

  // icon rotation interpolation
  const rotateInterpolate = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"], // arrow flips up/down with order
  });

  return (
    <SafeAreaView style={styles.screen}>
      {/* Master header (restored) */}
      <View style={{ marginVertical: 8 }}>
        <MasterHeader masterName={masterName ?? null} />
      </View>

      {/* Title row: "Owners List" left, sort control right */}
      <View style={styles.titleRow}>
        <Text style={styles.sectionTitle}>Owners List</Text>

        <TouchableOpacity
          style={styles.sortLabel}
          onPress={toggleSortOrder}
          accessibilityLabel="sort-toggle"
        >
          <Text style={styles.sortLabelText}>Sort By: Name</Text>

          {/* animated dropdown icon flips depending on asc/desc */}
          <Animated.View
            style={{
              transform: [{ rotate: rotateInterpolate }],
              marginLeft: 6,
            }}
          >
            <DropdownIcon width={14} height={14} />
          </Animated.View>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 24 }} />
      ) : (
        <FlatList
          data={sortedOwners}
          renderItem={renderItem}
          keyExtractor={(i) => i.id}
          contentContainerStyle={styles.listContainer}
          initialNumToRender={8}
          windowSize={6}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.l,
    marginTop: SPACING.s,
  },
  sectionTitle: { color: COLORS.textMuted, fontSize: 14 },
  sortLabel: { flexDirection: "row", alignItems: "center", padding: 6 },
  sortLabelText: { color: COLORS.textMuted },
  sortOrderText: { color: COLORS.textMuted, fontWeight: "700" },

  listContainer: { paddingTop: SPACING.m, paddingBottom: SPACING.xl },
});
