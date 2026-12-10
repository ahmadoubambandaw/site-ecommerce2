import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/data/products";

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = (searchParams.q ?? "").trim();
  const needle = query.toLowerCase();

  const results = needle
    ? products.filter(
        (product) =>
          product.name.toLowerCase().includes(needle) ||
          product.brand.toLowerCase().includes(needle) ||
          product.category.toLowerCase().includes(needle) ||
          product.description.toLowerCase().includes(needle),
      )
    : [];

  return (
    <div className="container-page">
      <nav className="flex items-center gap-2 py-4 text-sm text-muted">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span className="text-line">/</span>
        <span className="font-semibold text-ink">Recherche</span>
      </nav>

      <div className="pb-4">
        <h1 className="font-display text-2xl">
          {query ? `Resultats pour "${query}"` : "Recherche"}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {query
            ? `${results.length} article${results.length > 1 ? "s" : ""} trouve${results.length > 1 ? "s" : ""}.`
            : "Utilisez la loupe en haut de page pour chercher un produit."}
        </p>
      </div>

      {query && results.length === 0 ? (
        <div className="rounded-2xl border border-line p-8 text-center">
          <p className="text-sm text-muted">
            Aucun produit ne correspond a votre recherche. Essayez un autre mot :
            perruque, lace, huile, bonnet...
          </p>
          <Link href="/" className="btn-primary mt-5">
            Voir toute la boutique
          </Link>
        </div>
      ) : (
        results.length > 0 && <ProductGrid items={results} />
      )}
    </div>
  );
}
