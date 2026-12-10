"use client";

import Link from "next/link";
import Image from "next/image";
import Icon from "./Icon";
import type { Product } from "@/data/products";
import { money, off, soldLabel } from "@/lib/format";
import { useCart } from "./CartProvider";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const discount = off(product.compareAt, product.price);

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-2xl bg-lilac">
        <span className="badge-off absolute left-2 top-2 z-10">-{discount}%</span>
        <button
          type="button"
          aria-label="Ajouter aux favoris"
          className="absolute right-2 top-2 z-10 rounded-full bg-white/85 p-1.5 text-muted backdrop-blur hover:text-brand"
        >
          <Icon name="heart" size={16} />
        </button>
        <Link href={`/produit/${product.slug}`} className="block">
          <Image
            src={product.image}
            alt={product.name}
            width={420}
            height={420}
            className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </Link>
      </div>

      <div className="mt-2.5 flex flex-1 flex-col">
        <span className="text-sm font-semibold leading-snug">
          <Link href={`/produit/${product.slug}`}>{product.name}</Link>
        </span>
        <span className="mt-0.5 text-[13px] text-muted">
          {product.brand} {product.name}
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[12px] text-muted">
          <Icon name="star" size={13} className="fill-current text-brand" />
          <span className="font-semibold text-ink">{product.rating}</span>
          <span>|</span>
          <span>{soldLabel(product.sold)}</span>
        </span>

        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-[15px] font-bold text-ink">{money(product.price)}</span>
          <span className="text-[13px] text-muted line-through">
            {money(product.compareAt)}
          </span>
          <button
            type="button"
            aria-label="Ajouter au panier"
            onClick={() => add(product.id)}
            className="ml-auto rounded-md border border-line p-1.5 text-muted transition hover:border-brand hover:text-brand"
          >
            <Icon name="lock" size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
