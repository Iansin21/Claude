import { forwardRef } from "react";

interface MoneyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

/** Input de moneda MXN con prefijo "$". Se integra con react-hook-form via ref. */
export const MoneyInput = forwardRef<HTMLInputElement, MoneyInputProps>(
  function MoneyInput({ label, error, hint, id, ...props }, ref) {
    const inputId = id ?? props.name;
    return (
      <div>
        <label htmlFor={inputId} className="field-label">
          {label}
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft">
            $
          </span>
          <input
            id={inputId}
            ref={ref}
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            placeholder="0.00"
            className="field-input pl-8"
            aria-invalid={!!error}
            {...props}
          />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-ink-soft">
            MXN
          </span>
        </div>
        {hint && !error && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
        {error && <p className="field-error">{error}</p>}
      </div>
    );
  },
);
