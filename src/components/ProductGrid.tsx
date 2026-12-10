"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "@/data/products";
import Icon from "./Icon";

const sorts = [
  { id: "populaire", label: "Populaire" },
  { id: "prix-asc", label: "Prix croissant" },
  { id: "prix-desc", label: "Prix decroissant" },
  { id: "remise", label: "Meilleure remise" },
];

export default function ProductGrid({ items }: { items: Product[] }) {
  const [sort, setSort] = useState("populaire");

  const sorted = [...items].sort((a, b) => {
    if (sort === "prix-asc") return a.price - b.price;
    if (sort === "prix-desc") return b.price - a.price;
    if (sort === "remise") return b.compareAt / b.price - a.compareAt / a.price;
    return b.sold - a.sold;
  });

  return (
    <section className="pb-14">
      <div className="flex items-center justify-between gap-3 py-3">
        <div className="relative">
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="appearance-none rounded-full border border-line bg-white py-1.5 pl-3 pr-8 text-sm font-semibold"
          >
            {sorts.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <Icon
            name="chevron"
            size={16}
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rotate-90 text-muted"
          />
        </div>

        <button
          type="button"
          className="rounded-full border border-line bg-white px-3 py-1.5 text-sm font-semibold"
        >
          Filtre
        </button>
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-1 pb-3 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Icon name="truck" size={15} /> Livraison offerte des 50 $
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Icon name="shield" size={15} /> Paiement securise
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Icon name="refresh" size={15} /> Retour sous 30 jours
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:grid-cols-4">
        {sorted.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
