import Link from "next/link";
import Icon from "@/components/Icon";

export default function AccountPage() {
  return (
    <div className="container-page py-10">
      <h1 className="font-display text-2xl">Mon compte</h1>
      <p className="mt-2 text-sm text-muted">
        Connectez-vous pour suivre vos commandes et vos points fidelite.
      </p>

      <form className="mt-6 max-w-sm space-y-3">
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
      </form>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { title: "Mes commandes", text: "Suivi et historique" },
          { title: "Mes favoris", text: "Articles enregistres" },
          { title: "Adresses", text: "Livraison et facturation" },
        ].map((item) => (
          <Link
            key={item.title}
            href="/compte"
            className="rounded-2xl border border-line p-5 shadow-card hover:border-brand"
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
