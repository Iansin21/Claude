import { Heart } from "lucide-react";

export function EmpathyMessage({ message }: { message: string }) {
  return (
    <div className="rounded-xl2 border border-mint-100 bg-mint-50 p-6">
      <div className="flex gap-3">
        <Heart className="mt-0.5 h-6 w-6 shrink-0 text-mint-500" aria-hidden />
        <div>
          <p className="font-semibold text-ink-deep">Una nota para ti</p>
          <p className="mt-1 leading-relaxed text-ink-soft">{message}</p>
        </div>
      </div>
    </div>
  );
}
