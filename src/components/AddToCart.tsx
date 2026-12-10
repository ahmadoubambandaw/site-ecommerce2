"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { useCart } from "./CartProvider";

export default function AddToCart({ productId }: { productId: string }) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [done, setDone] = useState(false);

  return (
    <div className="mt-7">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-full border border-line">
          <button
            type="button"
            aria-label="Diminuer"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="rounded-full p-2.5 hover:text-brand"
          >
            <Icon name="minus" size={16} />
          </button>
          <span className="w-10 text-center text-sm font-bold tabular-nums">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Augmenter"
            onClick={() => setQuantity((value) => value + 1)}
            className="rounded-full p-2.5 hover:text-brand"
          >
            <Icon name="plus" size={16} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            add(productId, quantity);
            setDone(true);
          }}
          className="btn-primary flex-1 sm:flex-none sm:px-10"
        >
          Ajouter au panier
        </button>

        <Link href="/panier" className="btn-ghost">
          Voir le panier
        </Link>
      </div>

      {done && (
        <p className="mt-3 text-sm font-semibold text-brand">
          Article ajoute —{" "}
          <Link href="/panier" className="underline">
            finaliser la commande
          </Link>
        </p>
      )}
    </div>
  );
}
