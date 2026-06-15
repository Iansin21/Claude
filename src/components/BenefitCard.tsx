import type { LucideIcon } from "lucide-react";

interface BenefitCardProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  dark?: boolean;
}

export default function BenefitCard({
  icon: Icon,
  title,
  description,
  dark = false,
}: BenefitCardProps) {
  return (
    <div
      className={`group rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 ${
        dark
          ? "energy-border text-white hover:shadow-glow"
          : "border border-coal/10 bg-white text-ink shadow-card hover:shadow-glow"
      }`}
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-spark-gradient text-ink">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      {description && (
        <p className={`mt-2 text-sm ${dark ? "text-white/70" : "text-coal/70"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
