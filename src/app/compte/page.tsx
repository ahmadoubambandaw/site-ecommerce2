"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";

export default function AccountPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-2xl">Mon compte</h1>
      <p className="mt-2 text-sm text-muted">
        Connectez-vous pour suivre vos commandes et vos points fidelite.
      </p>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
        className="mt-6 max-w-sm space-y-3"
      >
        <input
          type="email"
          required
          placeholder="Email"
          className="w-full rounded-xl border border-line px-4 py-3 text-sm"
        />
        <input
          type="password"
          required
          placeholder="Mot de passe"
          className="w-full rounded-xl border border-line px-4 py-3 text-sm"
        />
        <button type="submit" className="btn-primary w-full">
          Se connecter
        </button>
        {sent && (
          <p className="rounded-xl bg-brand-light px-4 py-3 text-sm text-ink">
            L'espace client n'est pas encore actif : l'authentification sera
            branchee plus tard. En attendant, ecrivez-nous depuis la page{" "}
            <Link href="/contact" className="font-semibold underline">
              Contact
            </Link>{" "}
            pour suivre votre commande.
          </p>
        )}
      </form>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          {
            title: "Mes commandes",
            text: "Suivi et historique",
            href: "/contact",
          },
          {
            title: "Mes favoris",
            text: "Articles enregistres",
            href: "/favoris",
          },
          {
            title: "Adresses",
            text: "Livraison et facturation",
            href: "/commande",
          },
        ].map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="rounded-2xl border border-line p-5 shadow-card transition hover:border-brand"
          >
            <Icon name="user" size={20} className="text-brand" />
            <p className="mt-2 font-semibold">{item.title}</p>
            <p className="text-sm text-muted">{item.text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
