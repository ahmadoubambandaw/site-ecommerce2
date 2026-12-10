"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
import ThemeSwitch from "./ThemeSwitch";
import { categories, products } from "@/data/products";
import { useCart } from "./CartProvider";
import { money } from "@/lib/format";

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (needle.length < 2) return [];
    return products
      .filter(
        (product) =>
          product.name.toLowerCase().includes(needle) ||
          product.brand.toLowerCase().includes(needle) ||
          product.category.toLowerCase().includes(needle),
      )
      .slice(0, 6);
  }, [query]);

  const submitSearch = () => {
    const needle = query.trim();
    if (!needle) return;
    setSearchOpen(false);
    setQuery("");
    router.push(`/recherche?q=${encodeURIComponent(needle)}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page flex items-center gap-2 py-3 sm:gap-6">
        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen((value) => !value)}
          className="rounded-full p-2 hover:bg-lilac"
        >
          <Icon name="menu" size={22} />
        </button>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categorie/${category.slug}`}
              className="hover:text-brand"
            >
              {category.label}
            </Link>
          ))}
        </nav>

        <Link href="/" className="mx-auto text-center leading-none">
          <span className="block font-display text-xl tracking-wide sm:text-[28px]">
            TS HAIR
          </span>
          <span className="block text-[8px] font-semibold tracking-[0.3em] text-muted sm:text-[9px] sm:tracking-[0.35em]">
            PRINCESS SERIES
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/compte"
            aria-label="Mon compte"
            className="hidden rounded-full p-2 hover:bg-lilac sm:block"
          >
            <Icon name="user" size={22} />
          </Link>
          <button
            type="button"
            aria-label="Rechercher"
            onClick={() => setSearchOpen((value) => !value)}
            className="rounded-full p-2 hover:bg-lilac"
          >
            <Icon name="search" size={22} />
          </button>
          <Link
            href="/favoris"
            aria-label="Mes favoris"
            className="rounded-full p-2 hover:bg-lilac"
          >
            <Icon name="heart" size={22} />
          </Link>
          <Link
            href="/panier"
            aria-label="Panier"
            className="relative rounded-full p-2 hover:bg-lilac"
          >
            <Icon name="bag" size={22} />
            {count > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <ThemeSwitch />
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-line bg-white">
          <div className="container-page py-3">
            <div className="flex items-center gap-2 rounded-full border border-line px-4 py-2">
              <Icon name="search" size={18} className="text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") submitSearch();
                }}
                placeholder="Rechercher un produit..."
                className="w-full bg-transparent text-sm outline-none"
              />
              <button
                type="button"
                onClick={submitSearch}
                className="rounded-full bg-brand px-4 py-1.5 text-xs font-bold text-white"
              >
                Chercher
              </button>
            </div>

            {results.length > 0 && (
              <ul className="mt-2 divide-y divide-line overflow-hidden rounded-2xl border border-line">
                {results.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/produit/${product.slug}`}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                      }}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm hover:bg-lilac"
                    >
                      <span className="font-medium">{product.name}</span>
                      <span className="font-bold text-brand">{money(product.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {query.trim().length >= 2 && results.length === 0 && (
              <p className="mt-2 px-1 text-sm text-muted">
                Aucun produit ne correspond a "{query.trim()}".
              </p>
            )}
          </div>
        </div>
      )}

      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <div className="container-page grid grid-cols-2 gap-2 py-3 text-sm font-medium">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/categorie/${category.slug}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-lilac"
              >
                {category.label}
              </Link>
            ))}
            <Link
              href="/promotions"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-brand-light px-3 py-2 font-semibold"
            >
              Offres du jour
            </Link>
            <Link
              href="/compte"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-lilac"
            >
              Mon compte
            </Link>
            <Link
              href="/paiement"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-lilac"
            >
              Paiement
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-lilac"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
