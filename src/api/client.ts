// src/api/client.ts
import { Platform } from "react-native";
function getBaseUrl() {
  const LAN_IP = "<YOUR_LAN_IP_IF_ON_DEVICE>";

  if (Platform.OS === "android") {
    return "http://10.0.2.2:4000";
  }

  return "http://localhost:4000";
}

export const BASE = getBaseUrl();
console.log("[API] Base URL =", BASE);

async function fetchJSON(url: string, opts?: RequestInit) {
  console.log(`[API] → FETCH ${opts?.method ?? "GET"} ${url}`);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, { ...opts, signal: controller.signal });

    console.log("[API] ← STATUS", response.status);

    if (!response.ok) {
      let message = `HTTP ${response.status}`;
      try {
        const errorBody = await response.json();
        message = errorBody?.message || message;
      } catch {}
      console.warn("[API] ERROR BODY could not parse JSON");
      throw new Error(message);
    }

    const data = await response.json();

    if (Array.isArray((data as any)?.items)) {
      console.log("[API] ← ITEMS COUNT", data.items.length);
    } else {
      console.log("[API] ← BODY", data);
    }

    return data;
  } catch (error: any) {
    console.warn("[API] FETCH ERROR:", error?.message);
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

// GET /owners
export async function fetchOwners(params?: {
  sort?: "name" | "cats";
  limit?: number;
  offset?: number;
}) {
  const sort = params?.sort ?? "name";
  const limit = params?.limit ?? 100;
  const offset = params?.offset ?? 0;

  const url = `${BASE}/owners?sort=${sort}&limit=${limit}&offset=${offset}`;
  return fetchJSON(url);
}

// GET /owners/:id
export async function fetchOwner(id: string) {
  const url = `${BASE}/owners/${id}`;
  return fetchJSON(url);
}

// PATCH /owners/:id/master
export async function setMaster(id: string, makeMaster = true) {
  const url = `${BASE}/owners/${id}/master`;
  return fetchJSON(url, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ master: !!makeMaster }),
  });
}
