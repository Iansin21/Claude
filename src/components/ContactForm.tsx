"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const interests = [
  "Comprar",
  "Distribuir",
  "Evento",
  "Colaboracion",
  "Otro",
] as const;

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: interests[0] as string,
    message: "",
  });

  const buildMessage = () =>
    [
      `Hola ${siteConfig.brandName}!`,
      "",
      `Nombre: ${form.name}`,
      `Correo: ${form.email}`,
      `Telefono: ${form.phone}`,
      `Interes: ${form.interest}`,
      "",
      form.message,
    ].join("\n");

  const update = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(buildWhatsappUrl(buildMessage()), "_blank", "noopener");
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Contacto PowerGoms - ${form.interest}`,
  )}&body=${encodeURIComponent(buildMessage())}`;

  const inputClass =
    "mt-1 w-full rounded-xl border border-coal/15 bg-white px-4 py-3 text-ink transition-colors focus:border-power-orange focus:outline-none";

  return (
    <form onSubmit={handleWhatsapp} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-coal/80">
          Nombre
          <input
            type="text"
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Tu nombre"
            className={inputClass}
          />
        </label>
        <label className="text-sm font-medium text-coal/80">
          Correo
          <input
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            placeholder="tu@correo.com"
            className={inputClass}
          />
        </label>
        <label className="text-sm font-medium text-coal/80">
          Telefono
          <input
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="55 1234 5678"
            className={inputClass}
          />
        </label>
        <label className="text-sm font-medium text-coal/80">
          Tipo de interes
          <select
            value={form.interest}
            onChange={update("interest")}
            className={inputClass}
          >
            {interests.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium text-coal/80">
        Mensaje
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={update("message")}
          placeholder="Cuentanos en que te podemos ayudar"
          className={`${inputClass} resize-y`}
        />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-power-green px-6 py-3.5 font-semibold text-ink transition-all hover:bg-[#7fe04d] hover:-translate-y-0.5"
        >
          <Send className="h-4 w-4" /> Enviar por WhatsApp
        </button>
        <a
          href={mailtoHref}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-coal/15 px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-smoke"
        >
          Enviar por correo
        </a>
      </div>
    </form>
  );
}
