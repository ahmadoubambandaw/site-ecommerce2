"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products, type Product } from "@/data/products";

export type CartLine = { id: string; quantity: number };

type CartContextValue = {
  lines: CartLine[];
  items: { product: Product; quantity: number }[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  add: (id: string, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "tshair-cart";
const FREE_SHIPPING_FROM = 50;
const SHIPPING_FEE = 4.99;

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* stockage indisponible */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* stockage indisponible */
    }
  }, [lines]);

  const value = useMemo<CartContextValue>(() => {
    const items = lines
      .map((line) => {
        const product = products.find((entry) => entry.id === line.id);
        return product ? { product, quantity: line.quantity } : null;
      })
      .filter(
        (entry): entry is { product: Product; quantity: number } => entry !== null,
      );

    const subtotal = items.reduce(
      (sum, entry) => sum + entry.product.price * entry.quantity,
      0,
    );
    const count = items.reduce((sum, entry) => sum + entry.quantity, 0);
    const shipping =
      items.length === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;

    return {
      lines,
      items,
      count,
      subtotal,
      shipping,
      total: subtotal + shipping,
      add: (id, quantity = 1) =>
        setLines((current) => {
          const existing = current.find((line) => line.id === id);
          return existing
            ? current.map((line) =>
                line.id === id
                  ? { ...line, quantity: line.quantity + quantity }
                  : line,
              )
            : [...current, { id, quantity }];
        }),
      setQuantity: (id, quantity) =>
        setLines((current) =>
          quantity <= 0
            ? current.filter((line) => line.id !== id)
            : current.map((line) =>
                line.id === id ? { ...line, quantity } : line,
              ),
        ),
      remove: (id) =>
        setLines((current) => current.filter((line) => line.id !== id)),
      clear: () => setLines([]),
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart doit etre utilise dans un CartProvider");
  return context;
}
