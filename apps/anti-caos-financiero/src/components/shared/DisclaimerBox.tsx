import { Info } from "lucide-react";
import { LONG_DISCLAIMER, SHORT_DISCLAIMER } from "@/lib/constants";

export function DisclaimerBox({ variant = "short" }: { variant?: "short" | "long" }) {
  return (
    <div className="flex gap-3 rounded-xl border border-calm-200 bg-calm-100 p-4 text-sm text-ink-soft">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-ink-soft" aria-hidden />
      <p>{variant === "long" ? LONG_DISCLAIMER : SHORT_DISCLAIMER}</p>
    </div>
  );
}
