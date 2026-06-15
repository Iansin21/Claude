// =========================================================================
//  Feature flags y configuracion leida de variables de entorno.
//  Todo lo NEXT_PUBLIC_* es visible en el cliente (no poner secretos aqui).
//  Las claves secretas (STRIPE_SECRET_KEY, etc.) solo se leen en el servidor.
// =========================================================================

export const paymentsEnabled =
  process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";

export const paymentsProvider =
  (process.env.NEXT_PUBLIC_PAYMENTS_PROVIDER as "stripe" | "mercadopago") || "stripe";

export const leadsEnabled = process.env.NEXT_PUBLIC_LEADS_ENABLED === "true";

export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

/** true cuando NO hay pasarela configurada: la UI muestra "modo demo". */
export const isDemoMode = !paymentsEnabled;
