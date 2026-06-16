import { CheckCircle2, AlertTriangle, AlertCircle } from "lucide-react";
import type { RiskLevel } from "@/types/financial";

const CONFIG: Record<
  RiskLevel,
  { label: string; classes: string; icon: typeof CheckCircle2 }
> = {
  verde: {
    label: "Verde · Manejable",
    classes: "bg-stable-bg text-stable-text ring-stable-ring/40",
    icon: CheckCircle2,
  },
  amarillo: {
    label: "Amarillo · Requiere cuidado",
    classes: "bg-caution-bg text-caution-text ring-caution-ring/40",
    icon: AlertTriangle,
  },
  rojo: {
    label: "Rojo · Atención inmediata",
    classes: "bg-risk-bg text-risk-text ring-risk-ring/40",
    icon: AlertCircle,
  },
};

export function RiskBadge({ level, message }: { level: RiskLevel; message: string }) {
  const cfg = CONFIG[level];
  const Icon = cfg.icon;
  return (
    <div className={`rounded-xl2 p-6 ring-1 ${cfg.classes}`}>
      <div className="flex items-center gap-3">
        <Icon className="h-8 w-8 shrink-0" />
        <div>
          <p className="text-sm font-medium uppercase tracking-wide opacity-80">Tu diagnóstico</p>
          <p className="text-xl font-bold">{cfg.label}</p>
        </div>
      </div>
      <p className="mt-4 text-base leading-relaxed">{message}</p>
    </div>
  );
}
