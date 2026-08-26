"use client";

import DrCoffeeMark from "./DrCoffeeMark";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer>
      <div className="wrap footer-row">
        <div className="footer-brand">
          <DrCoffeeMark strokeWidth={5} />
          Dr. Coffee
        </div>
        <p className="fine-print">{t("footer.disclaimer")}</p>
      </div>
    </footer>
  );
}
