"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Copy, Check, MessageCircle, Mail } from "lucide-react";

import { TextField } from "@/components/form/TextField";
import { leadSchema, type LeadValues } from "@/lib/validators";
import { leadsEnabled, whatsappNumber } from "@/lib/config";
import { formatCurrency } from "@/lib/format";

interface Props {
  dailyBudget: number;
}

/**
 * Captura opcional de contacto + recordatorios low-effort.
 * - Si LEADS_ENABLED: guarda el lead (POST /api/leads).
 * - Siempre: ofrece texto copiable y, si hay numero, boton de WhatsApp.
 * No se guarda ningun dato financiero del reporte aqui.
 */
export function LeadCaptureForm({ dailyBudget }: Props) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: { name: "", email: "", phone: "", consent: false as unknown as true },
  });

  const reminderText = `Hoy mi límite de gasto es de ${formatCurrency(
    dailyBudget,
  )}. Antes de comprar algo, voy a revisar si es esencial.`;

  async function copyReminder() {
    try {
      await navigator.clipboard.writeText(reminderText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silencioso: si el navegador bloquea el portapapeles, el texto sigue visible.
    }
  }

  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(reminderText)}`
    : `https://wa.me/?text=${encodeURIComponent(reminderText)}`;

  async function onSubmit(values: LeadValues) {
    setError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: values.name, email: values.email, phone: values.phone }),
      });
      if (!res.ok) throw new Error("No se pudo guardar");
      setSaved(true);
    } catch {
      setError("No pudimos guardar tu contacto ahora. Intenta más tarde.");
    }
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-ink-deep">Tu recordatorio de la semana</h3>
      <p className="mt-1 text-sm text-ink-soft">
        Copia este mensaje y ponlo donde lo veas, o envíalo a tu WhatsApp.
      </p>

      <div className="mt-4 rounded-xl border border-calm-200 bg-calm-50 p-4 text-sm text-ink">
        {reminderText}
      </div>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <button type="button" onClick={copyReminder} className="btn-secondary">
          {copied ? <Check className="h-5 w-5 text-mint-500" /> : <Copy className="h-5 w-5" />}
          {copied ? "Copiado" : "Copiar texto"}
        </button>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          <MessageCircle className="h-5 w-5" /> Enviar por WhatsApp
        </a>
      </div>

      {leadsEnabled && !saved && (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4 border-t border-calm-200 pt-6">
          <p className="flex items-center gap-2 text-sm font-medium text-ink">
            <Mail className="h-4 w-4 text-ink-soft" /> ¿Quieres que te enviemos recordatorios?
          </p>
          <TextField label="Nombre" error={errors.name?.message} {...register("name")} />
          <TextField
            label="Correo (opcional)"
            type="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <TextField
            label="WhatsApp (opcional)"
            type="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <label className="flex items-start gap-2 text-sm text-ink-soft">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-calm-200 text-mint-500 focus:ring-mint-400"
              {...register("consent")}
            />
            Acepto que guarden mi contacto para enviarme recordatorios. Puedo pedir su eliminación
            cuando quiera.
          </label>
          {errors.consent && <p className="field-error">{errors.consent.message as string}</p>}
          {error && <p className="field-error">{error}</p>}
          <button type="submit" disabled={isSubmitting} className="btn-primary">
            {isSubmitting ? "Guardando..." : "Quiero recordatorios"}
          </button>
        </form>
      )}

      {saved && (
        <p className="mt-6 rounded-xl bg-stable-bg p-4 text-sm text-stable-text">
          Listo, guardamos tu contacto. Solo lo usaremos para recordatorios de organización personal.
        </p>
      )}
    </div>
  );
}
