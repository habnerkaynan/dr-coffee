"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { findItem } from "@/lib/menu-data";
import { buildPickupTxid, buildPixPayload } from "@/lib/pix";
import { createLocalStore } from "@/lib/local-store";

const SEQ_KEY = "drcoffee_seq";

export type DrawerStep = "cart" | "pay" | "ticket";

export interface OrderLine {
  id: string;
  qty: number;
  price: number;
}

export interface Order {
  code: string;
  name: string;
  items: OrderLine[];
  total: number;
  brcode: string;
}

type CartMap = Record<string, number>;

const cartStore = createLocalStore<CartMap>("drcoffee_cart", {});
const orderStore = createLocalStore<Order | null>("drcoffee_order", null);

interface CartContextValue {
  cart: CartMap;
  cartCount: number;
  cartTotal: number;
  addItem: (id: string) => void;
  incItem: (id: string) => void;
  decItem: (id: string) => void;

  drawerOpen: boolean;
  step: DrawerStep;
  payAttempt: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  goToPay: () => void;
  backToCart: () => void;

  pendingOrder: Order | null;
  generatePix: (name: string) => Order;
  confirmPaid: () => void;

  activeOrder: Order | null;
  newOrder: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const cart = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const activeOrder = useSyncExternalStore(orderStore.subscribe, orderStore.getSnapshot, orderStore.getServerSnapshot);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [step, setStep] = useState<DrawerStep>("cart");
  const [payAttempt, setPayAttempt] = useState(0);
  const [pendingOrder, setPendingOrder] = useState<Order | null>(null);

  const addItem = useCallback((id: string) => {
    cartStore.set({ ...cartStore.getSnapshot(), [id]: (cartStore.getSnapshot()[id] ?? 0) + 1 });
  }, []);

  const incItem = useCallback((id: string) => {
    const current = cartStore.getSnapshot();
    cartStore.set({ ...current, [id]: (current[id] ?? 0) + 1 });
  }, []);

  const decItem = useCallback((id: string) => {
    const current = cartStore.getSnapshot();
    const next = { ...current };
    const qty = (next[id] ?? 0) - 1;
    if (qty <= 0) delete next[id];
    else next[id] = qty;
    cartStore.set(next);
  }, []);

  const cartTotal = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const item = findItem(id);
      return item ? sum + item.price * qty : sum;
    }, 0);
  }, [cart]);

  const cartCount = useMemo(() => Object.values(cart).reduce((a, b) => a + b, 0), [cart]);

  const openDrawer = useCallback(() => {
    setDrawerOpen(true);
    setStep(orderStore.getSnapshot() ? "ticket" : "cart");
  }, []);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const goToPay = useCallback(() => {
    setPayAttempt((n) => n + 1);
    setStep("pay");
  }, []);

  const backToCart = useCallback(() => setStep("cart"), []);

  const generatePix = useCallback(
    (name: string): Order => {
      let seq = parseInt(localStorage.getItem(SEQ_KEY) || "0", 10);
      if (!seq) seq = Math.floor(Math.random() * 900) + 100;
      seq = (seq % 999) + 1;
      localStorage.setItem(SEQ_KEY, String(seq));
      const code = String(seq).padStart(3, "0");

      const current = cartStore.getSnapshot();
      const items: OrderLine[] = Object.entries(current)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => ({ id, qty, price: findItem(id)?.price ?? 0 }));
      const total = items.reduce((sum, line) => sum + line.price * line.qty, 0);

      const txid = buildPickupTxid(code, name);
      const brcode = buildPixPayload(total, txid, "Pedido Dr Coffee");

      const order: Order = { code, name, items, total, brcode };
      setPendingOrder(order);
      return order;
    },
    []
  );

  const confirmPaid = useCallback(() => {
    if (!pendingOrder) return;
    orderStore.set(pendingOrder);
    cartStore.set({});
    setPendingOrder(null);
    setStep("ticket");
  }, [pendingOrder]);

  const newOrder = useCallback(() => {
    orderStore.set(null);
    setStep("cart");
  }, []);

  const value: CartContextValue = {
    cart,
    cartCount,
    cartTotal,
    addItem,
    incItem,
    decItem,
    drawerOpen,
    step,
    payAttempt,
    openDrawer,
    closeDrawer,
    goToPay,
    backToCart,
    pendingOrder,
    generatePix,
    confirmPaid,
    activeOrder,
    newOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
