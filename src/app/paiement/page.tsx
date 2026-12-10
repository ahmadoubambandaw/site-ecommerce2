import Link from "next/link";
import Icon from "@/components/Icon";

const moyens = [
  {
    icon: "shield" as const,
    titre: "Carte bancaire (Visa / Mastercard)",
    texte:
      "Pour les commandes livrees hors du Senegal : le client paie en ligne avec sa carte, dans sa devise.",
  },
  {
    icon: "user" as const,
    titre: "PayPal",
    texte:
      "Pour les clients de la diaspora qui preferent regler depuis leur compte PayPal.",
  },
  {
    icon: "bag" as const,
    titre: "Wave",
    texte:
      "Pour les commandes livrees au Senegal, paiement instantane depuis le telephone.",
  },
  {
    icon: "bag" as const,
    titre: "Orange Money",
    texte: "Pour les commandes livrees au Senegal, validation par code USSD.",
  },
  {
    icon: "truck" as const,
    titre: "Paiement a la livraison",
    texte: "Le client regle en especes au livreur, au Senegal.",
  },
  {
    icon: "refresh" as const,
    titre: "Livraison a un proche",
    texte:
      "Le client a l'etranger fait livrer chez un proche au Senegal, qui regle sur place.",
  },
];

export default function PaiementPage() {
  return (
    <div className="container-page py-10">
      <h1 className="font-display text-2xl">Moyens de paiement</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Les moyens proposes s'adaptent a la zone de livraison choisie : carte
        bancaire et PayPal pour l'international, Wave, Orange Money et paiement a
        la livraison au Senegal.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moyens.map((moyen) => (
          <div
            key={moyen.titre}
            className="rounded-2xl border border-line p-5 shadow-card"
          >
            <Icon name={moyen.icon} size={20} className="text-brand" />
            <p className="mt-3 font-semibold">{moyen.titre}</p>
            <p className="mt-1 text-sm text-muted">{moyen.texte}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-lilac/50 p-5 text-sm text-muted">
        <p className="font-semibold text-ink">Encore une etape</p>
        <p className="mt-1">
          Aujourd'hui le site presente ces moyens mais n'encaisse pas encore : il
          faut ouvrir un compte marchand chez un prestataire (Stripe, PayDunya,
          CinetPay...) puis brancher son API. En attendant, les commandes sont
          confirmees par telephone ou par message.
        </p>
        <Link href="/commande" className="btn-primary mt-4">
          Passer une commande
        </Link>
      </div>
    </div>
  );
}
