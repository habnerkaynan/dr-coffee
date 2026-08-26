"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LocationSection() {
  const { t } = useLanguage();
  return (
    <section id="location">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{t("location.eyebrow")}</p>
          <h2>{t("location.title")}</h2>
        </div>
        <div className="location-card">
          <div>
            <h3>{t("location.address_label")}</h3>
            <p className="addr">
              Rodovia Senador Luiz Henrique da Silveira, 5005 — Tifa Monos
              <br />
              Jaraguá do Sul - SC, 89265-105
            </p>
            <a
              className="insta-link"
              href="https://www.instagram.com/lanchonete.idomedjgs"
              target="_blank"
              rel="noopener"
            >
              <span aria-hidden="true">📷</span> @lanchonete.idomedjgs
            </a>
          </div>
          <div>
            <h3>{t("location.hours_label")}</h3>
            <div className="hours-row">
              <span>{t("hours.weekday")}</span>
              <span>7h–19h</span>
            </div>
            <div className="hours-row">
              <span>{t("hours.saturday")}</span>
              <span>8h–13h</span>
            </div>
            <div className="hours-row">
              <span>{t("hours.sunday")}</span>
              <span>{t("hours.closed")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
