"use client";

import { useState } from "react";
import Icon from "@/components/Icon";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-2xl">Contact</h1>
      <p className="mt-2 text-sm text-muted">
        Une question sur une commande ou une perruque ? Ecrivez-nous, nous
        repondons en moins de 24 h.
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {sent ? (
          <div className="rounded-2xl border border-line bg-brand-light p-6">
            <Icon name="mail" size={24} className="text-brand" />
            <p className="mt-3 font-semibold">Message enregistre</p>
            <p className="mt-1 text-sm text-muted">
              Merci, nous revenons vers vous tres vite. L'envoi automatique par
              email sera branche avec le prestataire de messagerie.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="btn-ghost mt-4 py-2"
            >
              Ecrire un autre message
            </button>
          </div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
            className="space-y-3"
          >
            <input
              required
              placeholder="Nom"
              className="w-full rounded-xl border border-line px-4 py-3 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Email"
              className="w-full rounded-xl border border-line px-4 py-3 text-sm"
            />
            <textarea
              required
              rows={5}
              placeholder="Votre message"
              className="w-full rounded-xl border border-line px-4 py-3 text-sm"
            />
            <button type="submit" className="btn-primary">
              Envoyer
            </button>
          </form>
        )}

        <ul className="space-y-3 text-sm text-muted">
          <li className="flex items-center gap-2">
            <Icon name="mail" size={16} className="text-brand" /> contact@tshair.com
          </li>
          <li className="flex items-center gap-2">
            <Icon name="truck" size={16} className="text-brand" /> Dakar, Senegal
          </li>
          <li className="flex items-center gap-2">
            <Icon name="shield" size={16} className="text-brand" /> Lundi - Samedi, 9 h - 20 h
          </li>
        </ul>
      </div>
    </div>
  );
}
