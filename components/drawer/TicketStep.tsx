"use client";

import { findItem } from "@/lib/menu-data";
import { formatBRL } from "@/lib/format";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

export default function TicketStep() {
  const { lang, t } = useLanguage();
  const { activeOrder, newOrder } = useCart();

  return (
    <section className="drawer-panel" data-step="ticket">
      <div className="drawer-body" style={{ padding: "1rem 0" }}>
        <h3 style={{ fontSize: "1.05rem", padding: "0 1.3rem" }}>{t("ticket.title")}</h3>
        {activeOrder && (
          <div className="ticket">
            <span className="ticket-label">{t("ticket.pickup_label")}</span>
            <span className="ticket-code">
              {activeOrder.code} · {activeOrder.name}
            </span>
            <span className="ticket-paid">
              ✓ <span>{t("ticket.paid")}</span>
            </span>
            <div className="ticket-divider" />
            <div className="ticket-meta">
              {activeOrder.items.map((line) => {
                const item = findItem(line.id);
                return (
                  <div key={line.id}>
                    {line.qty}x {item ? item.name[lang] : line.id}
                  </div>
                );
              })}
              <div style={{ fontWeight: 600, marginTop: ".3rem" }}>
                {t("cart.total")}: {formatBRL(activeOrder.total)}
              </div>
            </div>
          </div>
        )}
        <p className="field-hint" style={{ padding: "0 1.3rem", textAlign: "center" }}>
          {t("ticket.show_counter")}
        </p>
      </div>
      <div className="drawer-foot">
        <button className="btn btn-ghost btn-block" onClick={newOrder}>
          {t("ticket.new_order")}
        </button>
      </div>
    </section>
  );
}
