"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";
import ThemeSwitch from "./ThemeSwitch";
import { categories } from "@/data/products";
import { useCart } from "./CartProvider";

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page flex items-center gap-3 py-3 sm:gap-6">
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
          <span className="block font-display text-2xl tracking-wide sm:text-[28px]">
            TS HAIR
          </span>
          <span className="block text-[9px] font-semibold tracking-[0.35em] text-muted">
            PRINCESS SERIES
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-3">
          <Link
            href="/compte"
            aria-label="Mon compte"
            className="hidden rounded-full p-2 hover:bg-lilac sm:block"
          >
            <Icon name="user" size={22} />
          </Link>
          <button type="button" aria-label="Rechercher" className="rounded-full p-2 hover:bg-lilac">
            <Icon name="search" size={22} />
          </button>
          <Link
            href="/promotions"
            aria-label="Promotions"
            className="relative rounded-full p-2 hover:bg-lilac"
          >
            <Icon name="gift" size={22} />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-brand" />
          </Link>
          <Link
            href="/contact"
            aria-label="Messages"
            className="hidden rounded-full p-2 hover:bg-lilac sm:block"
          >
            <Icon name="mail" size={22} />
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
          <div className="hidden sm:block">
            <ThemeSwitch />
          </div>
        </div>
      </div>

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
            <div className="col-span-2 flex items-center justify-between rounded-lg bg-lilac px-3 py-2">
              <span className="text-xs font-semibold text-muted">Couleur du site</span>
              <ThemeSwitch />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
