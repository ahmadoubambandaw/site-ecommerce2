"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { useCart } from "@/components/CartProvider";
import { money } from "@/lib/format";

type Mode = "local" | "international";

const zones: { id: string; label: string; fee: number; mode: Mode }[] = [
  { id: "dakar", label: "Dakar", fee: 0, mode: "local" },
  {
    id: "banlieue",
    label: "Banlieue (Pikine, Guediawaye, Rufisque)",
    fee: 2,
    mode: "local",
  },
  { id: "regions", label: "Autres regions du Senegal", fee: 5, mode: "local" },
  {
    id: "diaspora",
    label: "Livraison au Senegal par un proche (client a l'etranger)",
    fee: 0,
    mode: "local",
  },
  {
    id: "international",
    label: "Livraison a l'etranger (hors Senegal)",
    fee: 20,
    mode: "international",
  },
];

const payments: {
  id: string;
  label: string;
  note: string;
  mode: Mode;
}[] = [
  {
    id: "card",
    label: "Carte bancaire (Visa / Mastercard)",
    note: "Paiement international securise",
    mode: "international",
  },
  {
    id: "paypal",
    label: "PayPal",
    note: "Compte PayPal ou carte via PayPal",
    mode: "international",
  },
  {
    id: "wave",
    label: "Wave",
    note: "Paiement instantane depuis votre telephone",
    mode: "local",
  },
  {
    id: "orange",
    label: "Orange Money",
    note: "Validation par code USSD",
    mode: "local",
  },
  {
    id: "cash",
    label: "Paiement a la livraison",
    note: "Especes au livreur",
    mode: "local",
  },
];

export default function CheckoutPage() {
  const { items, subtotal, total, clear, count } = useCart();
  const [zone, setZone] = useState("dakar");
  const [payment, setPayment] = useState("wave");
  const [sent, setSent] = useState(false);

  const selectedZone = zones.find((entry) => entry.id === zone) ?? zones[0];
  const available = payments.filter((entry) => entry.mode === selectedZone.mode);
  const activePayment = available.some((entry) => entry.id === payment)
    ? payment
    : available[0].id;

  const grandTotal = total + selectedZone.fee;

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
          {available.find((entry) => entry.id === activePayment)?.label}).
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
              <input required type="tel" placeholder="Telephone (avec indicatif si a l'etranger)" className="rounded-xl border border-line px-4 py-3 text-sm sm:col-span-2" />
              <input required type="email" placeholder="Email" className="rounded-xl border border-line px-4 py-3 text-sm sm:col-span-2" />
              <input required placeholder="Adresse de livraison" className="rounded-xl border border-line px-4 py-3 text-sm sm:col-span-2" />
              <input placeholder="Pays" className="rounded-xl border border-line px-4 py-3 text-sm sm:col-span-2" />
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
            <p className="mt-1 text-xs text-muted">
              {selectedZone.mode === "international"
                ? "Livraison hors Senegal : paiement par carte bancaire ou PayPal."
                : "Livraison au Senegal : paiement par Wave, Orange Money ou a la livraison."}
            </p>
            <div className="mt-3 space-y-2">
              {available.map((entry) => (
                <label
                  key={entry.id}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border border-line px-4 py-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-light"
                >
                  <input
                    type="radio"
                    name="payment"
                    value={entry.id}
                    checked={activePayment === entry.id}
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
              <dd className="font-semibold">{money(selectedZone.fee)}</dd>
            </div>
            <div className="flex justify-between text-base">
              <dt className="font-semibold">Total</dt>
              <dd className="font-bold">{money(grandTotal)}</dd>
            </div>
          </dl>
          <button type="submit" className="btn-primary mt-5 w-full">
            Valider la commande
          </button>
          <p className="mt-3 flex items-start gap-2 text-xs text-muted">
            <Icon name="lock" size={14} /> Aucun paiement n'est encore encaisse : le
            tunnel est une demonstration, la commande est confirmee par telephone.
          </p>
        </aside>
      </form>
    </div>
  );
}
