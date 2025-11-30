// src/utils/sort.ts
import { Owner } from "../types/owner";

export function sortByName(list: Owner[]): Owner[] {
  return list.slice().sort((a, b) => a.name.localeCompare(b.name));
}

export function sortByCatsDesc(list: Owner[]): Owner[] {
  return list
    .slice()
    .sort((a, b) => (b.cats?.length || 0) - (a.cats?.length || 0));
}
