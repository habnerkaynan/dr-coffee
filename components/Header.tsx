"use client";

import { useEffect, useState } from "react";
import DrCoffeeMark from "./DrCoffeeMark";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { LANGUAGES } from "@/lib/i18n";

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const { cartCount, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [pop, setPop] = useState(false);
  const [prevCount, setPrevCount] = useState(cartCount);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trigger the pop animation during render (comparing against the previous
  // count, per React's "adjusting state when a prop changes" pattern)
  // rather than via setState in an effect body; the effect below only
  // clears it, from inside a timer callback.
  if (cartCount !== prevCount) {
    setPrevCount(cartCount);
    if (cartCount > 0) setPop(true);
  }

  useEffect(() => {
    if (!pop) return;
    const timer = setTimeout(() => setPop(false), 320);
    return () => clearTimeout(timer);
  }, [pop]);

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="wrap header-row">
        <a href="#top" className="brand">
          <DrCoffeeMark />
          <span className="brand-word">
            Dr. <em>Coffee</em>
          </span>
        </a>
        <nav className="primary-nav">
          <a href="#menu">{t("nav.menu")}</a>
          <a href="#about">{t("nav.about")}</a>
          <a href="#location">{t("nav.location")}</a>
          <span className="pix-chip">⚡ Pix</span>
        </nav>
        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label="Language">
            {LANGUAGES.map((code) => (
              <button key={code} aria-pressed={lang === code} onClick={() => setLang(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="cart-btn" onClick={openDrawer}>
            <span aria-hidden="true">🧾</span>
            <span>{t("nav.order")}</span>
            <span className={"cart-count" + (pop ? " pop" : "")}>{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
