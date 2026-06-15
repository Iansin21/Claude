import Link from "next/link";
import { SHORT_DISCLAIMER } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-calm-200 bg-white">
      <div className="container-app py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <p className="font-semibold text-ink-deep">Plan Anti-Caos Financiero de 7 Dias</p>
            <p className="mt-2 text-sm text-ink-soft">{SHORT_DISCLAIMER}</p>
          </div>
          <nav className="flex flex-col gap-2 text-sm text-ink-soft">
            <Link href="/crear-plan" className="hover:text-mint-600">Crear mi plan</Link>
            <Link href="/premium" className="hover:text-mint-600">Versión premium</Link>
            <Link href="/privacidad" className="hover:text-mint-600">Aviso de privacidad</Link>
            <Link href="/terminos" className="hover:text-mint-600">Términos de uso</Link>
          </nav>
        </div>
        <p className="mt-8 text-xs text-ink-soft/70">
          © {new Date().getFullYear()} Plan Anti-Caos Financiero. Herramienta educativa de organización personal.
          No es asesoría financiera, legal, psicológica ni médica. No se conecta a bancos.
        </p>
      </div>
    </footer>
  );
}
