"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "@/data/products";
import { categories } from "@/data/products";
import Icon from "./Icon";

const sorts = [
  { id: "populaire", label: "Populaire" },
  { id: "prix-asc", label: "Prix croissant" },
  { id: "prix-desc", label: "Prix decroissant" },
  { id: "remise", label: "Meilleure remise" },
  { id: "note", label: "Mieux notees" },
];

const PALIER = 100;

export default function ProductGrid({ items }: { items: Product[] }) {
  const [sort, setSort] = useState("populaire");
  const [filterOpen, setFilterOpen] = useState(false);
  const [cats, setCats] = useState<string[]>([]);
  const [price, setPrice] = useState(PALIER);
  const [onlyDeals, setOnlyDeals] = useState(false);

  const filtered = useMemo(
    () =>
      items.filter((product) => {
        if (cats.length > 0 && !cats.includes(product.category)) return false;
        if (product.price > price) return false;
        if (onlyDeals && product.compareAt <= product.price) return false;
        return true;
      }),
    [items, cats, price, onlyDeals],
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "prix-asc") return a.price - b.price;
    if (sort === "prix-desc") return b.price - a.price;
    if (sort === "remise") return b.compareAt / b.price - a.compareAt / a.price;
    if (sort === "note") return b.rating - a.rating;
    return b.sold - a.sold;
  });

  const activeFilters =
    cats.length + (onlyDeals ? 1 : 0) + (price < PALIER ? 1 : 0);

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
          onClick={() => setFilterOpen((value) => !value)}
          aria-expanded={filterOpen}
          className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
            activeFilters > 0
              ? "border-brand bg-brand-light text-brand"
              : "border-line bg-white"
          }`}
        >
          Filtre
          {activeFilters > 0 && (
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
              {activeFilters}
            </span>
          )}
        </button>
      </div>

      {filterOpen && (
        <div className="mb-4 rounded-2xl border border-line p-4 shadow-card">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">
            Categories
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = cats.includes(category.slug);
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() =>
                    setCats((current) =>
                      active
                        ? current.filter((entry) => entry !== category.slug)
                        : [...current, category.slug],
                    )
                  }
                  className={`rounded-full border px-3 py-1.5 text-sm transition ${
                    active
                      ? "border-brand bg-brand-light font-semibold text-brand"
                      : "border-line hover:border-ink/30"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-xs font-bold uppercase tracking-wide text-muted">
            Prix maximum : {price} $
          </p>
          <input
            type="range"
            min={5}
            max={PALIER}
            value={price}
            onChange={(event) => setPrice(Number(event.target.value))}
            className="mt-2 w-full accent-brand"
          />

          <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={onlyDeals}
              onChange={(event) => setOnlyDeals(event.target.checked)}
              className="accent-brand"
            />
            Uniquement les articles en promotion
          </label>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setCats([]);
                setPrice(PALIER);
                setOnlyDeals(false);
              }}
              className="btn-ghost py-2"
            >
              Reinitialiser
            </button>
            <button
              type="button"
              onClick={() => setFilterOpen(false)}
              className="btn-primary py-2"
            >
              Voir {sorted.length} article{sorted.length > 1 ? "s" : ""}
            </button>
          </div>
        </div>
      )}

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

      {sorted.length === 0 ? (
        <p className="rounded-2xl border border-line p-8 text-center text-sm text-muted">
          Aucun article ne correspond a ces filtres.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:grid-cols-4">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
