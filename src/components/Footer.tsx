import Link from "next/link";
import { Zap, Instagram, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/tienda", label: "Tienda" },
  { href: "/distribuidores", label: "Distribuidores" },
  { href: "/faq", label: "FAQ" },
  { href: "/contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-power-orange text-white">
              <Zap className="h-5 w-5" fill="currentColor" />
            </span>
            <span className="font-display text-2xl uppercase tracking-tight">
              Power<span className="text-power-orange">Goms</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm text-white/60">
            {siteConfig.slogan}. Gomitas energeticas masticables con cafeina
            microencapsulada. Energia portatil para moverte al ritmo de tu dia.
          </p>
          <p className="mt-4 max-w-md text-xs text-white/40">
            {siteConfig.responsibleNotice}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white/80">
            Navegacion
          </h3>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/60 transition-colors hover:text-power-orange"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white/80">
            Contacto
          </h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={buildWhatsappUrl("Hola PowerGoms! Tengo una pregunta.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-power-green"
              >
                <Zap className="h-4 w-4" /> WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-power-orange"
              >
                <Mail className="h-4 w-4" /> {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-power-purple"
              >
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-white/40 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. Todos los
            derechos reservados.
          </p>
          <p>Producto con cafeina. No es medicamento. Consume con moderacion.</p>
        </div>
      </div>
    </footer>
  );
}
