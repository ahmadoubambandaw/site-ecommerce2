import Icon from "@/components/Icon";

export default function ContactPage() {
  return (
    <div className="container-page py-10">
      <h1 className="font-display text-2xl">Contact</h1>
      <p className="mt-2 text-sm text-muted">
        Une question sur une commande ou une perruque ? Ecrivez-nous, nous
        repondons en moins de 24 h.
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <form className="space-y-3">
          <input required placeholder="Nom" className="w-full rounded-xl border border-line px-4 py-3 text-sm" />
          <input required type="email" placeholder="Email" className="w-full rounded-xl border border-line px-4 py-3 text-sm" />
          <textarea required rows={5} placeholder="Votre message" className="w-full rounded-xl border border-line px-4 py-3 text-sm" />
          <button type="submit" className="btn-primary">
            Envoyer
          </button>
        </form>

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
