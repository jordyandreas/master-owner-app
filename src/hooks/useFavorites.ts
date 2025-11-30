// src/hooks/useFavorites.ts
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoriteContext";

export default function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites() must be used within <FavoritesProvider>");
  }

  // Keep API shape compatible with your previous hook
  return {
    favorites: ctx.favorites,
    isFavorite: ctx.isFavorite,
    toggle: ctx.toggle,
    setFavorite: ctx.setFavorite,
    ready: ctx.ready,
  };
}
