"use client";

import { useEffect, useRef } from "react";
import { CATEGORIES, Category } from "@/lib/menu-data";
import { useLanguage } from "@/context/LanguageContext";

interface Props {
  active: Category;
  onChange: (cat: Category) => void;
}

export default function CategoryTabs({ active, onChange }: Props) {
  const { t } = useLanguage();
  const wrapRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveIndicator = () => {
      const activeBtn = wrapRef.current?.querySelector<HTMLButtonElement>("button[aria-pressed='true']");
      const indicator = indicatorRef.current;
      if (!activeBtn || !indicator) return;
      indicator.style.width = activeBtn.offsetWidth + "px";
      indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    };
    moveIndicator();
    window.addEventListener("resize", moveIndicator);
    return () => window.removeEventListener("resize", moveIndicator);
  }, [active]);

  return (
    <div className="cat-tabs" ref={wrapRef}>
      <div className="tab-indicator" ref={indicatorRef} />
      {CATEGORIES.map((cat) => (
        <button key={cat} aria-pressed={cat === active} onClick={() => onChange(cat)}>
          {t("cat." + cat)}
        </button>
      ))}
    </div>
  );
}
