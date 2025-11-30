// src/context/FavoritesContext.tsx
import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "masterOwnerApp:favorites_v1";

type FavoritesMap = Record<string, true>;

type FavoritesContextValue = {
  favorites: FavoritesMap;
  isFavorite: (id: string) => boolean;
  toggle: (id: string) => Promise<void>;
  setFavorite: (id: string, value: boolean) => Promise<void>;
  ready: boolean;
};

export const FavoritesContext = createContext<FavoritesContextValue | null>(
  null
);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [map, setMap] = useState<FavoritesMap>({});
  const [ready, setReady] = useState(false);

  // Load stored favorites once on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!mounted) return;
        if (raw) {
          const arr: string[] = JSON.parse(raw);
          const next: FavoritesMap = {};
          arr.forEach((id) => (next[id] = true));
          setMap(next);
        }
      } catch (err) {
        console.warn("FavoritesProvider: failed to load", err);
      } finally {
        setReady(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Persist helper
  const persist = useCallback(async (next: FavoritesMap) => {
    try {
      const arr = Object.keys(next);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (err) {
      console.warn("FavoritesProvider: failed to persist", err);
    }
  }, []);

  // setFavorite API
  const setFavorite = useCallback(
    async (id: string, value: boolean) => {
      setMap((prev) => {
        const next = { ...prev };
        if (value) next[id] = true;
        else delete next[id];
        persist(next);
        return next;
      });
    },
    [persist]
  );

  // toggle API
  const toggle = useCallback(
    async (id: string) => {
      setMap((prev) => {
        const next = { ...prev };
        if (prev[id]) delete next[id];
        else next[id] = true;
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const isFavorite = useCallback((id: string) => !!map[id], [map]);

  const value = useMemo(
    () => ({ favorites: map, isFavorite, toggle, setFavorite, ready }),
    [map, isFavorite, toggle, setFavorite, ready]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}
