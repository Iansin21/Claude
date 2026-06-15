"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingCart, Zap } from "lucide-react";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/tienda", label: "Tienda" },
  { href: "/distribuidores", label: "Distribuidores" },
  { href: "/faq", label: "FAQ" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cierra el menu movil al cambiar de ruta.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled
          ? "border-b border-coal/10 bg-cream/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6"
        aria-label="Navegacion principal"
      >
        <Link href="/" className="flex items-center gap-2" aria-label="PowerGoms inicio">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-power-orange text-white shadow-glow">
            <Zap className="h-5 w-5" fill="currentColor" />
          </span>
          <span className="font-display text-2xl uppercase tracking-tight text-ink">
            Power<span className="text-power-orange">Goms</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-ink text-white"
                      : "text-ink/80 hover:bg-ink/5 hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition-transform hover:scale-105"
            aria-label={`Abrir carrito, ${count} articulos`}
          >
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-power-orange px-1 text-xs font-bold text-white">
                {count}
              </span>
            )}
          </button>

          <Link
            href="/tienda"
            className="hidden rounded-full bg-power-orange px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-all hover:bg-[#ff7714] sm:inline-flex"
          >
            Comprar
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink md:hidden"
            aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-coal/10 bg-cream md:hidden">
          <ul className="space-y-1 px-4 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-xl px-4 py-3 font-semibold text-ink hover:bg-ink/5"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/tienda"
                className="mt-2 block rounded-xl bg-power-orange px-4 py-3 text-center font-semibold text-white"
              >
                Comprar ahora
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
