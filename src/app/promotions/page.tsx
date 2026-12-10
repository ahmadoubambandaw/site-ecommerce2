import ProductGrid from "@/components/ProductGrid";
import CountdownBar from "@/components/CountdownBar";
import { products } from "@/data/products";

export default function PromotionsPage() {
  const deals = products.filter(
    (product) => product.compareAt / product.price >= 1.15,
  );

  return (
    <div className="container-page">
      <CountdownBar label="Offre du jour · jusqu'a -60 % · livraison offerte des 50 $" />
      <div className="py-8">
        <h1 className="font-display text-2xl">Offres du jour</h1>
        <p className="mt-2 text-sm text-muted">
          {deals.length} articles en promotion — quantites limitees.
        </p>
      </div>
      <ProductGrid items={deals} />
    </div>
  );
}
