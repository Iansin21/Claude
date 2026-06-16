# Plan Anti-Caos Financiero de 7 Días

Herramienta web simple y **educativa** para ordenar tu dinero cuando estás
estresado: priorizar pagos y saber cuánto puedes gastar cada día hasta tu
próximo ingreso.

> **Importante:** Esta herramienta ofrece orientación educativa y organización
> financiera básica. **No** sustituye asesoría financiera, legal, psicológica o
> médica profesional. **No** se conecta a bancos.

Promesa del producto:

> _"Dime cuánto tienes, qué debes y cuándo cobras. Te doy un plan claro para
> sobrevivir esta semana sin entrar en pánico."_

---

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (paleta cálida, mobile-first)
- **React Hook Form** + **Zod** (formulario guiado y validación)
- **jsPDF** (PDF descargable, 100% en cliente)
- **lucide-react** (íconos)
- **Vitest** (pruebas del motor de cálculo)

No requiere base de datos ni login para funcionar. Stripe / Mercado Pago /
Supabase / Resend son **opcionales** y se activan por variables de entorno.

---

## Cómo correr el proyecto

```bash
# 1. Entra a la carpeta del proyecto
cd apps/anti-caos-financiero

# 2. Instala dependencias
npm install

# 3. (Opcional) copia las variables de entorno
cp .env.example .env.local

# 4. Modo desarrollo
npm run dev
# Abre http://localhost:3000

# 5. Build de producción
npm run build && npm start

# 6. Pruebas
npm test
```

---

## Flujo principal

1. `/` — Landing page (propuesta de valor, cómo funciona, precios, FAQ).
2. `/crear-plan` — Formulario guiado por pasos (dinero, pagos urgentes, gastos
   inevitables, deudas, contexto).
3. Cálculo del diagnóstico y generación del plan (en cliente, función pura).
4. `/resultado` — Diagnóstico semáforo, resumen, presupuesto diario, pagos
   priorizados, plan de 7 días, mensaje empático, advertencias.
5. Descarga de **PDF**.
6. Captura **opcional** de lead / recordatorio por WhatsApp.
7. `/premium` — Monetización por pago único (modo demo si no hay pasarela).

Páginas legales: `/privacidad`, `/terminos`.

---

## Arquitectura

El **motor financiero** vive en `src/lib/` como funciones **puras** (sin red,
sin DOM, sin storage), por lo que es fácil de testear y reutilizar:

| Archivo | Responsabilidad |
| --- | --- |
| `financial-calculations.ts` | Totales, días al ingreso, presupuesto diario |
| `risk-engine.ts` | Semáforo verde / amarillo / rojo |
| `prioritization.ts` | Orden de pagos + recomendaciones cuidadosas |
| `plan-generator.ts` | Plan de 7 (y 30) días, mensaje empático, advertencias |
| `crisis-detection.ts` | Detección heurística de crisis emocional |
| `engine.ts` | Orquestador: `computeFinancialResult(input)` |
| `pdf-generator.ts` | PDF descargable con jsPDF |
| `validators.ts` | Esquemas Zod + sanitización |
| `store.ts` | sessionStorage temporal (sin persistencia sensible) |
| `config.ts` | Feature flags leídos del entorno |

Los datos del formulario se llevan a `/resultado` mediante `sessionStorage`
(`store.ts`); **no se envían a ningún servidor por defecto**.

---

## Variables de entorno

Todas son opcionales. El MVP funciona end-to-end sin ninguna (modo demo).
Ver [`.env.example`](./.env.example).

| Variable | Para qué |
| --- | --- |
| `NEXT_PUBLIC_PAYMENTS_ENABLED` | `true/false` — activa el flujo de pago |
| `NEXT_PUBLIC_PAYMENTS_PROVIDER` | `stripe` o `mercadopago` |
| `NEXT_PUBLIC_LEADS_ENABLED` | `true/false` — captura de leads |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | número para el botón de recordatorio |
| `STRIPE_SECRET_KEY`, … | credenciales de Stripe (servidor) |
| `MERCADOPAGO_ACCESS_TOKEN`, … | credenciales de Mercado Pago (servidor) |
| `NEXT_PUBLIC_SUPABASE_URL`, … | solo si activas persistencia de leads |
| `RESEND_API_KEY`, … | solo si activas correos |

> Nunca se hardcodean claves. Si activas pagos sin credenciales, la pasarela
> responde "modo demo".

---

## Pagos (preparado, low-effort)

- Modelo: **pago único** por reporte premium (sin suscripciones).
- `src/app/api/checkout/route.ts` valida el plan y, si la pasarela está activa
  y configurada, ahí se crea la sesión de Stripe Checkout o la preferencia de
  Mercado Pago (esqueleto incluido con comentarios). En modo demo no cobra.

## Leads (opcional, privacidad primero)

- `src/app/api/leads/route.ts` guarda **solo** nombre, correo, teléfono y fecha.
- Nunca guarda el detalle financiero del reporte.
- Si Supabase no está configurado, opera en modo demo (no persiste).
- Tablas sugeridas en Supabase: `leads`, `reports_metadata`, `payments`
  (este MVP solo usa `leads`).

---

## Seguridad y privacidad

- No se conecta a bancos. No pide contraseñas bancarias, RFC, CURP, INE ni
  dirección exacta.
- Los datos financieros viven solo en el navegador durante la sesión.
- Botón de **reiniciar / borrar** datos en `/resultado`.
- Sanitización básica de texto y validación con Zod.
- Detección de texto sensible → muestra un **mensaje de seguridad** que deriva a
  ayuda profesional (no intenta resolver crisis con IA).

---

## Pruebas

`npm test` cubre el motor (`src/lib/engine.test.ts`):

- Caso verde, amarillo y rojo.
- Caso sin deudas.
- Orden correcto de pagos por esencialidad, fecha y urgencia.
- Detección de texto sensible (crisis) y caso de estrés financiero normal.

---

## Despliegue

Listo para **Vercel**: importa la carpeta `apps/anti-caos-financiero` como un
proyecto (Root Directory = `apps/anti-caos-financiero`), agrega tus variables de
entorno y despliega.

---

## Personalización rápida

- Precios y features: `src/data/pricing.ts`
- FAQ: `src/data/faq.ts`
- Textos y disclaimers: `src/lib/constants.ts`
- Reglas del semáforo: `GREEN_BUFFER_RATIO`, `TIGHT_DAILY_BUDGET_MXN` en
  `src/lib/constants.ts`
- Paleta y tipografía: `tailwind.config.ts`
