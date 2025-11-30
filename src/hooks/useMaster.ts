// src/hooks/useMaster.ts
import { useContext } from "react";
import { MasterContext } from "../context/MasterContext";

export default function useMaster() {
  const ctx = useContext(MasterContext);
  if (!ctx) {
    throw new Error("useMaster() must be used within <MasterProvider>");
  }
  return ctx;
}
