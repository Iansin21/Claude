import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface WarningNoticeProps {
  className?: string;
  compact?: boolean;
}

/** Aviso de consumo responsable. Profesional, no alarmista. */
export default function WarningNotice({
  className = "",
  compact = false,
}: WarningNoticeProps) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-2xl border border-power-orange/30 bg-power-orange/5 p-4 ${className}`}
    >
      <AlertTriangle
        className="mt-0.5 h-5 w-5 flex-shrink-0 text-power-orange"
        aria-hidden="true"
      />
      <p className={`text-coal/80 ${compact ? "text-xs" : "text-sm"}`}>
        {siteConfig.responsibleNotice}
      </p>
    </div>
  );
}
