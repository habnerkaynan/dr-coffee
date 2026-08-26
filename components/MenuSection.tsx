"use client";

import { useState } from "react";
import CategoryTabs from "./CategoryTabs";
import MenuCard from "./MenuCard";
import { Category, MENU_ITEMS } from "@/lib/menu-data";
import { useLanguage } from "@/context/LanguageContext";

export default function MenuSection() {
  const { t } = useLanguage();
  const [active, setActive] = useState<Category>("coffee");
  const items = MENU_ITEMS.filter((item) => item.cat === active);

  return (
    <section className="menu-section" id="menu">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{t("menu.eyebrow")}</p>
          <h2>{t("menu.title")}</h2>
          <p>{t("menu.subtitle")}</p>
        </div>
        <CategoryTabs active={active} onChange={setActive} />
        <div className="menu-grid" key={active}>
          {items.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
