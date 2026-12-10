import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import AddToCart from "@/components/AddToCart";
import { getProduct, products } from "@/data/products";
import { money, off, soldLabel } from "@/lib/format";
import Icon from "@/components/Icon";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const discount = off(product.compareAt, product.price);
  const related = products
    .filter((entry) => entry.category === product.category && entry.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container-page">
      <nav className="flex flex-wrap items-center gap-2 py-4 text-sm text-muted">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span className="text-line">/</span>
        <Link href={`/categorie/${product.category}`} className="hover:text-brand">
          {product.category}
        </Link>
        <span className="text-line">/</span>
        <span className="font-semibold text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl bg-lilac">
          <span className="badge-off absolute left-3 top-3 z-10">-{discount}%</span>
          <Image
            src={product.image}
            alt={product.name}
            width={900}
            height={900}
            className="aspect-square w-full object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
            {product.brand}
          </p>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-2 text-sm text-muted">
            <Icon name="star" size={15} className="fill-current text-brand" />
            <span className="font-semibold text-ink">{product.rating}</span>
            <span>·</span>
            <span>{soldLabel(product.sold)}</span>
          </div>

          <div className="mt-5 flex items-end gap-3">
            <span className="text-3xl font-bold">{money(product.price)}</span>
            <span className="pb-1 text-base text-muted line-through">
              {money(product.compareAt)}
            </span>
            <span className="badge-off mb-1.5">-{discount}%</span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted">
            {product.description}
          </p>

          <AddToCart productId={product.id} />

          <ul className="mt-6 space-y-2 text-sm text-muted">
            <li className="flex items-center gap-2">
              <Icon name="truck" size={16} className="text-brand" /> Livraison 24-48 h
              a Dakar, 48-72 h en region
            </li>
            <li className="flex items-center gap-2">
              <Icon name="shield" size={16} className="text-brand" /> Paiement Wave,
              Orange Money ou a la livraison
            </li>
            <li className="flex items-center gap-2">
              <Icon name="refresh" size={16} className="text-brand" /> Retour gratuit sous
              30 jours
            </li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="py-14">
          <h2 className="mb-5 font-display text-xl">Vous aimerez aussi</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4">
            {related.map((entry) => (
              <ProductCard key={entry.id} product={entry} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
