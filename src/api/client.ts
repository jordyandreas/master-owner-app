// src/api/client.ts
import { Platform } from "react-native";

// --------------------------------------------
// Base URL Logic
// --------------------------------------------
function getBaseUrl() {
  // If you're testing on a physical device:
  // 1) Replace the LAN_IP below with your computer's IP address
  // 2) Uncomment the return line at the bottom

  const LAN_IP = "<YOUR_LAN_IP_IF_ON_DEVICE>"; // e.g. 192.168.1.42

  if (Platform.OS === "android") {
    // Android emulator -> "localhost" on host = "10.0.2.2"
    return "http://10.0.2.2:4000";
  }

  // iOS simulator can use localhost
  return "http://localhost:4000";

  // For physical device, uncomment this:
  // return `http://${LAN_IP}:4000`;
}

export const BASE = getBaseUrl();
console.log("[API] Base URL =", BASE);

// --------------------------------------------
// Helper: Fetch with Timeout + Good Logging
// --------------------------------------------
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

    // Parse JSON safely
    const data = await response.json();

    // Log meaningfully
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

// --------------------------------------------
// Endpoints
// --------------------------------------------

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
