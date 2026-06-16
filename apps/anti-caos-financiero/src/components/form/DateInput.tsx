import { forwardRef } from "react";

interface DateInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

/** Input de fecha. Se integra con react-hook-form via ref. */
export const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
  function DateInput({ label, error, hint, id, ...props }, ref) {
    const inputId = id ?? props.name;
    return (
      <div>
        <label htmlFor={inputId} className="field-label">
          {label}
        </label>
        <input
          id={inputId}
          ref={ref}
          type="date"
          className="field-input"
          aria-invalid={!!error}
          {...props}
        />
        {hint && !error && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
        {error && <p className="field-error">{error}</p>}
      </div>
    );
  },
);
