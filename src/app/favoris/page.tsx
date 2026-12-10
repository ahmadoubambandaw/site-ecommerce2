"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Icon from "@/components/Icon";
import { useFavorites } from "@/components/FavoritesProvider";
import { products } from "@/data/products";

export default function FavoritesPage() {
  const { ids, clear } = useFavorites();
  const items = products.filter((product) => ids.includes(product.id));

  return (
    <div className="container-page py-8">
      <h1 className="font-display text-2xl">Mes favoris ({items.length})</h1>
      <p className="mt-1 text-sm text-muted">
        Vos articles enregistres dans ce navigateur.
      </p>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-line p-8 text-center">
          <Icon name="heart" size={36} className="mx-auto text-muted" />
          <p className="mt-3 text-sm text-muted">
            Aucun favori pour le moment. Touchez le coeur sur un produit pour
            l'enregistrer ici.
          </p>
          <Link href="/" className="btn-primary mt-5">
            Voir la boutique
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6">
            <button
              type="button"
              onClick={clear}
              className="text-sm font-semibold text-muted hover:text-brand"
            >
              Vider mes favoris
            </button>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
