import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/data/products";
import Icon from "@/components/Icon";

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-b from-lilac to-white">
        <div className="container-page grid gap-6 py-10 sm:grid-cols-2 sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Princess Series
            </p>
            <h1 className="mt-3 font-display text-3xl leading-tight sm:text-5xl">
              Full Look, Less Effort
            </h1>
            <p className="mt-4 max-w-md text-sm text-muted sm:text-base">
              Tout pour vos cheveux : perruques, lace, soins et accessoires —
              jusqu'a -60 % pendant l'offre du jour.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/categorie/perruques" className="btn-primary">
                Voir les perruques
              </Link>
              <Link href="/promotions" className="btn-ghost">
                Offres du jour
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Livraison", value: "24-48 h", icon: "truck" as const },
              { label: "Paiement", value: "Wave · OM", icon: "shield" as const },
              { label: "Retours", value: "30 jours", icon: "refresh" as const },
              { label: "Clientes", value: "9 000+", icon: "user" as const },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-line bg-white p-4 shadow-card"
              >
                <Icon name={item.icon} size={20} className="text-brand" />
                <p className="mt-2 text-xs uppercase tracking-wide text-muted">
                  {item.label}
                </p>
                <p className="text-lg font-bold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page">
        <nav className="flex items-center gap-2 py-4 text-sm text-muted">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="text-line">/</span>
          <span className="font-semibold text-ink">Hair Care &amp; Styling</span>
        </nav>
        <ProductGrid items={products} />
      </div>
    </>
  );
}
