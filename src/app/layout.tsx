import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Header from "@/components/Header";
import CountdownBar from "@/components/CountdownBar";
import Icon from "@/components/Icon";
import ThemeScript from "@/components/ThemeScript";
import { CartProvider } from "@/components/CartProvider";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "TS Hair — Princess Series",
  description:
    "Boutique en ligne TS Hair : coiffure, perruques, soins et accessoires cheveux.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="orange">
      <body className="font-sans">
        <ThemeScript />
        <ThemeProvider>
          <FavoritesProvider>
            <CartProvider>
              <CountdownBar />
              <Header />
              <main>{children}</main>

              <footer className="mt-10 border-t border-line bg-lilac/60">
                <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="font-display text-xl">TS HAIR</p>
                    <p className="mt-2 text-sm text-muted">
                      Coiffure, perruques et soins capillaires. Livraison partout au
                      Senegal et a l'etranger.
                    </p>
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold">Boutique</p>
                    <ul className="mt-3 space-y-2 text-muted">
                      <li>
                        <Link href="/categorie/coiffure">Coiffure</Link>
                      </li>
                      <li>
                        <Link href="/categorie/perruques">Perruques</Link>
                      </li>
                      <li>
                        <Link href="/categorie/soins">Soins</Link>
                      </li>
                      <li>
                        <Link href="/categorie/accessoires">Accessoires</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold">Aide</p>
                    <ul className="mt-3 space-y-2 text-muted">
                      <li>
                        <Link href="/favoris">Mes favoris</Link>
                      </li>
                      <li>
                        <Link href="/promotions">Offres du jour</Link>
                      </li>
                      <li>
                        <Link href="/paiement">Moyens de paiement</Link>
                      </li>
                      <li>
                        <Link href="/contact">Contact</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold">Paiement</p>
                    <ul className="mt-3 space-y-2 text-muted">
                      <li className="inline-flex items-center gap-2">
                        <Icon name="shield" size={15} /> Carte bancaire (international)
                      </li>
                      <li className="inline-flex items-center gap-2">
                        <Icon name="bag" size={15} /> Wave &amp; Orange Money
                      </li>
                      <li className="inline-flex items-center gap-2">
                        <Icon name="truck" size={15} /> Paiement a la livraison
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="border-t border-line py-4 text-center text-xs text-muted">
                  Copyright TS Hair — Tous droits reserves.
                </div>
              </footer>
            </CartProvider>
          </FavoritesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
