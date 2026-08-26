"use client";

import { useState } from "react";
import { findItem } from "@/lib/menu-data";
import { formatBRL } from "@/lib/format";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import PixQRCode from "../PixQRCode";

/**
 * Remounted (via a `key` from CartDrawer) every time the drawer enters the
 * "pay" step, so local state below always starts fresh without needing an
 * effect to reset it in response to the step changing.
 */
export default function PayStep() {
  const { lang, t } = useLanguage();
  const { cart, cartTotal, backToCart, pendingOrder, generatePix, confirmPaid } = useCart();
  const { showToast } = useToast();

  const [phase, setPhase] = useState<"name" | "qr">("name");
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState(false);

  function handleGenerate() {
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError(true);
      return;
    }
    setNameError(false);
    generatePix(trimmed);
    setPhase("qr");
  }

  function handleCopy() {
    if (!pendingOrder) return;
    navigator.clipboard
      ?.writeText(pendingOrder.brcode)
      .then(() => showToast(t("checkout.copied")))
      .catch(() => showToast(t("checkout.copied")));
  }

  const ids = Object.keys(cart).filter((id) => cart[id] > 0);

  return (
    <section className="drawer-panel" data-step="pay">
      <div className="drawer-body">
        <button className="btn-text" onClick={backToCart}>
          ← <span>{t("checkout.back")}</span>
        </button>
        <h3 style={{ fontSize: "1.05rem" }}>{t("checkout.title")}</h3>

        <div className="pay-summary">
          {ids.map((id) => {
            const item = findItem(id);
            if (!item) return null;
            return (
              <div className="row" key={id}>
                <span>
                  {cart[id]}x {item.name[lang]}
                </span>
                <span>{formatBRL(item.price * cart[id])}</span>
              </div>
            );
          })}
          <div className="row total">
            <span>{t("cart.total")}</span>
            <span>{formatBRL(cartTotal)}</span>
          </div>
        </div>

        {phase === "name" && (
          <div>
            <label className="field-label" htmlFor="payerName">
              {t("checkout.name_label")}
            </label>
            <input
              className="field-input"
              id="payerName"
              type="text"
              maxLength={30}
              placeholder={t("checkout.name_placeholder")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ marginTop: ".4rem" }}
            />
            <p className="field-hint" style={{ marginTop: ".35rem" }}>
              {t("checkout.name_hint")}
            </p>
            {nameError && <p className="field-error show">{t("checkout.name_required")}</p>}
            <button className="btn btn-primary btn-block" onClick={handleGenerate} style={{ marginTop: ".9rem" }}>
              {t("checkout.generate")}
            </button>
          </div>
        )}

        {phase === "qr" && pendingOrder && (
          <div>
            <div className="qr-wrap">
              <PixQRCode text={pendingOrder.brcode} />
              <p className="qr-caption">{t("checkout.scan")}</p>
            </div>
            <p className="field-hint" style={{ margin: ".7rem 0 .35rem" }}>
              {t("checkout.or_copy")}
            </p>
            <div className="brcode-box">
              <div className="brcode-text">{pendingOrder.brcode}</div>
              <button className="copy-icon-btn" onClick={handleCopy}>
                {t("checkout.copy_code")}
              </button>
            </div>
            <button className="btn btn-primary btn-block" onClick={confirmPaid} style={{ marginTop: "1rem" }}>
              {t("checkout.confirm")}
            </button>
            <p className="field-hint" style={{ marginTop: ".4rem", textAlign: "center" }}>
              {t("checkout.confirm_hint")}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
