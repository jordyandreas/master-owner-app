// src/context/MasterContext.tsx
import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { fetchOwners, setMaster as apiSetMaster } from "@src/api/client";
import type { Owner } from "@src/types/owner";

type MasterState = {
  masterId: string | null;
  masterName: string | null;
  ready: boolean;
  refresh: () => Promise<void>;
  makeMaster: (id: string) => Promise<void>;
};

export const MasterContext = createContext<MasterState | null>(null);

export function MasterProvider({ children }: { children: React.ReactNode }) {
  const [masterId, setMasterId] = useState<string | null>(null);
  const [masterName, setMasterName] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const res = await fetchOwners({ limit: 1000 });
      const first: Owner | undefined = (res.items || [])[0];
      setMasterId(first?.id ?? null);
      setMasterName(first?.name ?? null);
    } catch (err) {
      console.warn("MasterProvider: refresh failed", err);
      setMasterId(null);
      setMasterName(null);
    } finally {
      setReady(true);
    }
  }, []);

  // provider function to call backend and refresh local master state
  const makeMaster = useCallback(
    async (id: string) => {
      try {
        await apiSetMaster(id, true);
        // After successful request, refresh the master info
        await refresh();
      } catch (err) {
        console.warn("MasterProvider: makeMaster failed", err);
        throw err;
      }
    },
    [refresh]
  );

  useEffect(() => {
    refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({ masterId, masterName, ready, refresh, makeMaster }),
    [masterId, masterName, ready, refresh, makeMaster]
  );

  return (
    <MasterContext.Provider value={value}>{children}</MasterContext.Provider>
  );
}
