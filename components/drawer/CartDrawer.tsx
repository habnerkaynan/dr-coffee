"use client";

import CartStep from "./CartStep";
import PayStep from "./PayStep";
import TicketStep from "./TicketStep";
import { DrawerStep, useCart } from "@/context/CartContext";

const STEP_ORDER: DrawerStep[] = ["cart", "pay", "ticket"];

export default function CartDrawer() {
  const { drawerOpen, step, payAttempt, closeDrawer } = useCart();
  const offset = STEP_ORDER.indexOf(step) * 33.3333;

  return (
    <>
      <div className={"backdrop" + (drawerOpen ? " open" : "")} onClick={closeDrawer} />
      <aside className={"drawer" + (drawerOpen ? " open" : "")} aria-label="Cart">
        <div className="drawer-head">
          <span className="brand-word">
            Dr. <em>Coffee</em>
          </span>
          <button className="drawer-close" aria-label="Close" onClick={closeDrawer}>
            ×
          </button>
        </div>
        <div className="drawer-steps" style={{ transform: `translateX(-${offset}%)` }}>
          <CartStep />
          <PayStep key={payAttempt} />
          <TicketStep />
        </div>
      </aside>
    </>
  );
}
