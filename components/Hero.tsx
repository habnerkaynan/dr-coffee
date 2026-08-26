"use client";

import { useRef } from "react";
import DrCoffeeMark from "./DrCoffeeMark";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
  const badgeRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = badgeRef.current;
    if (!el || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${px * 14}deg) rotateX(${-py * 14}deg)`;
  }

  function handlePointerLeave() {
    const el = badgeRef.current;
    if (el) el.style.transform = "rotateY(0deg) rotateX(0deg)";
  }

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">{t("hero.eyebrow")}</p>
          <h1>
            {t("hero.title.pre")} <span className="accent">{t("hero.title.accent")}</span>.
          </h1>
          <p className="lede">{t("hero.subtitle")}</p>
          <div className="hero-ctas">
            <a href="#menu" className="btn btn-primary">
              {t("hero.cta_menu")}
            </a>
            <a
              href="https://www.instagram.com/lanchonete.idomedjgs"
              target="_blank"
              rel="noopener"
              className="btn btn-ghost"
            >
              {t("hero.cta_instagram")}
            </a>
          </div>
        </div>
        <div
          className="hero-badge"
          ref={badgeRef}
          style={{ perspective: "600px" }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="ring" aria-hidden="true" />
          <DrCoffeeMark strokeWidth={3.2} />
        </div>
      </div>
    </section>
  );
}
