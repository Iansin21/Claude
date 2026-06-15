import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-calm-200 bg-calm-50/80 backdrop-blur">
      <nav className="container-app flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-ink-deep">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint-100 text-mint-600">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <span className="hidden sm:inline">Plan Anti-Caos</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/premium"
            className="hidden text-sm font-medium text-ink-soft hover:text-mint-600 sm:inline"
          >
            Premium
          </Link>
          <Link href="/crear-plan" className="btn-primary px-4 py-2 text-sm">
            Crear mi plan
          </Link>
        </div>
      </nav>
    </header>
  );
}
