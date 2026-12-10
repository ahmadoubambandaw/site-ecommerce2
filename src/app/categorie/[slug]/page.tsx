import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import { categories, getProductsByCategory } from "@/data/products";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories.find((entry) => entry.slug === params.slug);
  if (!category) notFound();

  return (
    <div className="container-page">
      <nav className="flex items-center gap-2 py-4 text-sm text-muted">
        <span>Home</span>
        <span className="text-line">/</span>
        <span className="font-semibold text-ink">{category.label}</span>
      </nav>
      <ProductGrid items={getProductsByCategory(category.slug)} />
    </div>
  );
}
