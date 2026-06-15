import { NextResponse } from "next/server";
import { z } from "zod";
import { PAID_PLANS } from "@/data/pricing";

// =========================================================================
//  POST /api/checkout
//  Crea (o simula) una sesion de pago de PAGO UNICO para un plan premium.
//
//  - Si NEXT_PUBLIC_PAYMENTS_ENABLED != "true": modo demo, no cobra.
//  - Si esta activo: aqui se integraria Stripe Checkout o Mercado Pago
//    usando las claves secretas del entorno. Se deja el esqueleto listo.
//
//  Nunca se hardcodean claves: todo viene de variables de entorno.
// =========================================================================

const checkoutInput = z.object({
  sku: z.string().min(1),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON invalido" }, { status: 400 });
  }

  const parsed = checkoutInput.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Datos invalidos" }, { status: 422 });
  }

  const plan = PAID_PLANS.find((p) => p.sku === parsed.data.sku);
  if (!plan) {
    return NextResponse.json({ ok: false, error: "Plan no encontrado" }, { status: 404 });
  }

  const paymentsEnabled = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";
  const provider = process.env.NEXT_PUBLIC_PAYMENTS_PROVIDER || "stripe";

  if (!paymentsEnabled) {
    return NextResponse.json({ ok: true, mode: "demo", plan: plan.id });
  }

  // --- Integracion real (preparada) --------------------------------------
  // Aqui crearias la sesion de pago segun el proveedor configurado.
  //
  // Stripe (ejemplo conceptual):
  //   const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  //   const session = await stripe.checkout.sessions.create({
  //     mode: "payment",
  //     line_items: [{ price_data: { currency: "mxn", unit_amount: plan.price * 100,
  //       product_data: { name: plan.name } }, quantity: 1 }],
  //     success_url: `${origin}/premium?status=ok`,
  //     cancel_url: `${origin}/premium?status=cancel`,
  //   });
  //   return NextResponse.json({ ok: true, url: session.url });
  //
  // Mercado Pago: crear preference con MERCADOPAGO_ACCESS_TOKEN y devolver init_point.

  const hasStripe = provider === "stripe" && !!process.env.STRIPE_SECRET_KEY;
  const hasMp = provider === "mercadopago" && !!process.env.MERCADOPAGO_ACCESS_TOKEN;

  if (!hasStripe && !hasMp) {
    return NextResponse.json(
      { ok: false, error: "Pasarela activada pero sin credenciales configuradas." },
      { status: 501 },
    );
  }

  // Cuando se implemente la pasarela real, devolver { ok: true, url }.
  return NextResponse.json(
    { ok: false, error: "Integracion de pago pendiente de implementar." },
    { status: 501 },
  );
}
