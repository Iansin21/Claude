import { NextResponse } from "next/server";
import { z } from "zod";

// =========================================================================
//  POST /api/leads
//  Guarda UNICAMENTE datos minimos de contacto (nombre/correo/telefono/fecha).
//  Nunca recibe ni guarda el detalle financiero del reporte.
//
//  Por defecto (sin Supabase configurado) opera en "modo demo": valida y
//  responde ok sin persistir. Para persistir de verdad, conecta Supabase
//  abajo usando las variables de entorno (ver .env.example).
// =========================================================================

const leadInput = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().max(20).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON invalido" }, { status: 400 });
  }

  const parsed = leadInput.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Datos invalidos" }, { status: 422 });
  }

  const leadsEnabled = process.env.NEXT_PUBLIC_LEADS_ENABLED === "true";
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  // Si no esta habilitado o falta configuracion -> modo demo (no persiste).
  if (!leadsEnabled || !supabaseUrl || !supabaseKey) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  // --- Persistencia real (preparada, opcional) ---------------------------
  // Inserta SOLO contacto minimo en la tabla `leads`. Sin datos financieros.
  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/leads`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: parsed.data.name,
        email: parsed.data.email || null,
        phone: parsed.data.phone || null,
        created_at: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(`Supabase ${res.status}`);
    return NextResponse.json({ ok: true, mode: "stored" });
  } catch {
    return NextResponse.json({ ok: false, error: "No se pudo guardar" }, { status: 502 });
  }
}
