import { AlertTriangle } from "lucide-react";

export function WarningsList({ warnings }: { warnings: string[] }) {
  if (warnings.length === 0) return null;
  return (
    <div className="rounded-xl2 border border-caution-ring/40 bg-caution-bg p-5">
      <div className="flex items-center gap-2 text-caution-text">
        <AlertTriangle className="h-5 w-5" />
        <p className="font-semibold">Ten en cuenta</p>
      </div>
      <ul className="mt-3 space-y-2">
        {warnings.map((w, i) => (
          <li key={i} className="flex gap-2 text-sm text-caution-text/90">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-caution-ring" />
            <span>{w}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
