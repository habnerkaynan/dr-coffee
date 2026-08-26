"use client";

import { findItem } from "@/lib/menu-data";
import { formatBRL } from "@/lib/format";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

export default function CartStep() {
  const { lang, t } = useLanguage();
  const { cart, cartTotal, incItem, decItem, goToPay } = useCart();
  const ids = Object.keys(cart).filter((id) => cart[id] > 0);

  return (
    <section className="drawer-panel" data-step="cart">
      <div className="drawer-body">
        {ids.length === 0 ? (
          <p className="drawer-empty">{t("cart.empty")}</p>
        ) : (
          ids.map((id) => {
            const item = findItem(id);
            if (!item) return null;
            return (
              <div className="cart-line" key={id}>
                <div>
                  <div className="cart-line-name">{item.name[lang]}</div>
                  <div className="cart-line-price">{formatBRL(item.price)}</div>
                </div>
                <div className="qty-ctrl">
                  <button onClick={() => decItem(id)} aria-label="Decrease quantity">
                    −
                  </button>
                  <span>{cart[id]}</span>
                  <button onClick={() => incItem(id)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="drawer-foot">
        <div className="drawer-total">
          <span>{t("cart.total")}</span>
          <span>{formatBRL(cartTotal)}</span>
        </div>
        <button className="btn btn-primary btn-block" disabled={ids.length === 0} onClick={goToPay}>
          {t("cart.checkout")}
        </button>
      </div>
    </section>
  );
}
