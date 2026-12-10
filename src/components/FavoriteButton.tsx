"use client";

import Icon from "./Icon";
import { useFavorites } from "./FavoritesProvider";

export default function FavoriteButton({
  productId,
  className = "absolute right-2 top-2 z-10 rounded-full bg-white/85 p-1.5 backdrop-blur",
}: {
  productId: string;
  className?: string;
}) {
  const { has, toggle } = useFavorites();
  const active = has(productId);

  return (
    <button
      type="button"
      aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      aria-pressed={active}
      onClick={(event) => {
        event.preventDefault();
        toggle(productId);
      }}
      className={`${className} transition ${
        active ? "text-brand" : "text-muted hover:text-brand"
      }`}
    >
      <Icon name="heart" size={16} className={active ? "fill-current" : undefined} />
    </button>
  );
}
