"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";
import Header from "./Header";
import EcgDivider from "./EcgDivider";
import Hero from "./Hero";
import MenuSection from "./MenuSection";
import AboutSection from "./AboutSection";
import LocationSection from "./LocationSection";
import Footer from "./Footer";
import CartDrawer from "./drawer/CartDrawer";
import Toast from "./Toast";

export default function ClientApp() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <CartProvider>
          <Header />
          <EcgDivider />
          <main>
            <Hero />
            <MenuSection />
            <AboutSection />
            <LocationSection />
          </main>
          <Footer />
          <CartDrawer />
          <Toast />
        </CartProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
