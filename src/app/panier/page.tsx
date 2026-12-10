"use client";

import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { useCart } from "@/components/CartProvider";
import { money } from "@/lib/format";

export default function CartPage() {
  const { items, subtotal, shipping, total, setQuantity, remove, count } = useCart();

  if (count === 0) {
    return (
      <div className="container-page py-20 text-center">
        <Icon name="bag" size={40} className="mx-auto text-muted" />
        <h1 className="mt-4 font-display text-2xl">Votre panier est vide</h1>
        <p className="mt-2 text-sm text-muted">
          Parcourez la boutique et ajoutez vos articles preferes.
        </p>
        <Link href="/" className="btn-primary mt-6">
          Voir la boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-8">
      <h1 className="font-display text-2xl">Panier ({count})</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <ul className="divide-y divide-line rounded-2xl border border-line">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-4 p-4">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-lilac">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={200}
                  height={200}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col">
                <span className="font-semibold">{product.name}</span>
                <span className="text-[13px] text-muted">{product.brand}</span>
                <span className="mt-1 font-bold">{money(product.price)}</span>

                <div className="mt-auto flex items-center gap-3">
                  <div className="flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      aria-label="Diminuer"
                      onClick={() => setQuantity(product.id, quantity - 1)}
                      className="p-2 hover:text-brand"
                    >
                      <Icon name="minus" size={15} />
                    </button>
                    <span className="w-8 text-center text-sm font-bold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Augmenter"
                      onClick={() => setQuantity(product.id, quantity + 1)}
                      className="p-2 hover:text-brand"
                    >
                      <Icon name="plus" size={15} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(product.id)}
                    className="text-[13px] font-semibold text-muted hover:text-brand"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-line p-5 shadow-card">
          <h2 className="font-display text-lg">Recapitulatif</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Sous-total</dt>
              <dd className="font-semibold">{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Livraison</dt>
              <dd className="font-semibold">
                {shipping === 0 ? "Offerte" : money(shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base">
              <dt className="font-semibold">Total</dt>
              <dd className="font-bold">{money(total)}</dd>
            </div>
          </dl>
          <Link href="/commande" className="btn-primary mt-5 w-full">
            Passer la commande
          </Link>
          <p className="mt-3 flex items-center gap-2 text-xs text-muted">
            <Icon name="lock" size={14} /> Paiement securise — Wave, Orange Money, a la
            livraison
          </p>
        </aside>
      </div>
    </div>
  );
}
