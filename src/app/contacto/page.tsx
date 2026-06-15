import type { Metadata } from "next";
import { Mail, MessageCircle, Instagram, Music2 } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta a PowerGoms para comprar, distribuir, eventos o colaboraciones. Escribenos por WhatsApp o correo.",
};

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Escribenos directo",
    href: buildWhatsappUrl("Hola PowerGoms! Tengo una pregunta."),
    external: true,
  },
  {
    icon: Mail,
    label: "Correo",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    external: false,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@powergoms",
    href: siteConfig.instagram,
    external: true,
  },
  {
    icon: Music2,
    label: "TikTok",
    value: "@powergoms",
    href: siteConfig.tiktok,
    external: true,
  },
];

export default function ContactoPage() {
  return (
    <>
      <section className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-power-orange">
            Contacto
          </span>
          <h1 className="display-heading mt-3 text-5xl sm:text-6xl">
            Hablemos de energia
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            Comprar, distribuir, eventos o colaboraciones: cuentanos que
            necesitas y te respondemos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionTitle align="left" title="Envianos un mensaje" />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside>
            <h2 className="text-lg font-bold text-ink">Otras formas de contacto</h2>
            <ul className="mt-6 space-y-4">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 rounded-2xl border border-coal/10 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-glow"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-spark-gradient text-ink">
                      <channel.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-bold text-ink">
                        {channel.label}
                      </span>
                      <span className="block text-sm text-coal/60">
                        {channel.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-smoke p-4 text-xs text-coal/60">
              Tip: si vas a distribuir, menciona tu tipo de negocio y tu ciudad
              para darte una respuesta mas rapida.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
