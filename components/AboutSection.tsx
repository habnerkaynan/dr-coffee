"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();
  return (
    <section id="about">
      <div className="wrap about-grid">
        <div>
          <p className="eyebrow">{t("about.eyebrow")}</p>
          <h2>{t("about.title")}</h2>
          <p>{t("about.body")}</p>
        </div>
        <div className="vitals">
          <div className="vital">
            <span className="vital-num">180+</span>
            <span className="vital-label">{t("about.stat1")}</span>
          </div>
          <div className="vital">
            <span className="vital-num">~5 min</span>
            <span className="vital-label">{t("about.stat2")}</span>
          </div>
          <div className="vital">
            <span className="vital-num">3</span>
            <span className="vital-label">{t("about.stat3")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
