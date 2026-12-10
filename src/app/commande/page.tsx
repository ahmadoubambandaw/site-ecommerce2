"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { useCart } from "@/components/CartProvider";
import { money } from "@/lib/format";

const zones = [
  { id: "dakar", label: "Dakar", fee: 0 },
  { id: "banlieue", label: "Banlieue (Pikine, Guediawaye, Rufisque)", fee: 2 },
  { id: "regions", label: "Autres regions", fee: 5 },
];

const payments = [
  { id: "wave", label: "Wave", note: "Paiement instantane depuis votre telephone" },
  { id: "orange", label: "Orange Money", note: "Validation par code USSD" },
  { id: "cash", label: "Paiement a la livraison", note: "Especes au livreur" },
];

export default function CheckoutPage() {
  const { items, subtotal, total, clear, count } = useCart();
  const [zone, setZone] = useState("dakar");
  const [payment, setPayment] = useState("wave");
  const [sent, setSent] = useState(false);

  const zoneFee = zones.find((entry) => entry.id === zone)?.fee ?? 0;
  const grandTotal = total + zoneFee;

  if (count === 0 && !sent) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="font-display text-2xl">Aucun article a commander</h1>
        <Link href="/" className="btn-primary mt-6">
          Retour a la boutique
        </Link>
      </div>
    );
  }

  if (sent) {
    return (
      <div className="container-page py-20 text-center">
        <Icon name="shield" size={40} className="mx-auto text-brand" />
        <h1 className="mt-4 font-display text-2xl">Commande enregistree</h1>
        <p className="mt-2 text-sm text-muted">
          Nous vous contactons pour confirmer la livraison et le paiement (
          {payments.find((entry) => entry.id === payment)?.label}).
        </p>
        <Link href="/" className="btn-primary mt-6">
          Continuer mes achats
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-8">
      <h1 className="font-display text-2xl">Commande</h1>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
          clear();
        }}
        className="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr]"
      >
        <div className="space-y-6">
          <fieldset className="rounded-2xl border border-line p-5">
            <legend className="px-2 font-display text-lg">Coordonnees</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <input required placeholder="Prenom" className="rounded-xl border border-line px-4 py-3 text-sm" />
              <input required placeholder="Nom" className="rounded-xl border border-line px-4 py-3 text-sm" />
              <input required type="tel" placeholder="Telephone (ex. 77 123 45 67)" className="rounded-xl border border-line px-4 py-3 text-sm sm:col-span-2" />
              <input required type="email" placeholder="Email" className="rounded-xl border border-line px-4 py-3 text-sm sm:col-span-2" />
              <input required placeholder="Adresse de livraison" className="rounded-xl border border-line px-4 py-3 text-sm sm:col-span-2" />
            </div>
          </fieldset>

          <fieldset className="rounded-2xl border border-line p-5">
            <legend className="px-2 font-display text-lg">Zone de livraison</legend>
            <div className="mt-3 space-y-2">
              {zones.map((entry) => (
                <label
                  key={entry.id}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-light"
                >
                  <input
                    type="radio"
                    name="zone"
                    value={entry.id}
                    checked={zone === entry.id}
                    onChange={() => setZone(entry.id)}
                    className="accent-brand"
                  />
                  <span className="flex-1">{entry.label}</span>
                  <span className="font-semibold">
                    {entry.fee === 0 ? "Offerte" : money(entry.fee)}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="rounded-2xl border border-line p-5">
            <legend className="px-2 font-display text-lg">Paiement</legend>
            <div className="mt-3 space-y-2">
              {payments.map((entry) => (
                <label
                  key={entry.id}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border border-line px-4 py-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-light"
                >
                  <input
                    type="radio"
                    name="payment"
                    value={entry.id}
                    checked={payment === entry.id}
                    onChange={() => setPayment(entry.id)}
                    className="mt-1 accent-brand"
                  />
                  <span>
                    <span className="block font-semibold">{entry.label}</span>
                    <span className="block text-xs text-muted">{entry.note}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="h-fit rounded-2xl border border-line p-5 shadow-card">
          <h2 className="font-display text-lg">Votre commande</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex justify-between gap-3">
                <span className="text-muted">
                  {quantity} × {product.name}
                </span>
                <span className="font-semibold">
                  {money(product.price * quantity)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Sous-total</dt>
              <dd className="font-semibold">{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Livraison</dt>
              <dd className="font-semibold">{money(zoneFee)}</dd>
            </div>
            <div className="flex justify-between text-base">
              <dt className="font-semibold">Total</dt>
              <dd className="font-bold">{money(grandTotal)}</dd>
            </div>
          </dl>
          <button type="submit" className="btn-primary mt-5 w-full">
            Valider la commande
          </button>
        </aside>
      </form>
    </div>
  );
}
