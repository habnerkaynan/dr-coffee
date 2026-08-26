"use client";

import { useRef, useState } from "react";
import { MenuItem } from "@/lib/menu-data";
import { formatBRL } from "@/lib/format";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

export default function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const { lang, t } = useLanguage();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleAdd() {
    addItem(item.id);
    setAdded(true);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setAdded(false), 900);
  }

  return (
    <div className="item-card" style={{ "--i": index } as React.CSSProperties}>
      <div className="item-top">
        <span className="item-name">{item.name[lang]}</span>
        <span className="item-price">{formatBRL(item.price)}</span>
      </div>
      <p className="item-desc">{item.desc[lang]}</p>
      <button className={"item-add" + (added ? " added" : "")} onClick={handleAdd}>
        <span className="lbl">
          {added ? "✓ " + t("menu.added") : "+ " + t("menu.add")}
        </span>
      </button>
    </div>
  );
}
