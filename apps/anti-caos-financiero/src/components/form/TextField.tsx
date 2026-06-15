import { forwardRef } from "react";

interface BaseProps {
  label: string;
  error?: string;
  hint?: string;
}

type InputProps = BaseProps & React.InputHTMLAttributes<HTMLInputElement>;
type AreaProps = BaseProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const TextField = forwardRef<HTMLInputElement, InputProps>(
  function TextField({ label, error, hint, id, ...props }, ref) {
    const inputId = id ?? props.name;
    return (
      <div>
        <label htmlFor={inputId} className="field-label">
          {label}
        </label>
        <input id={inputId} ref={ref} className="field-input" aria-invalid={!!error} {...props} />
        {hint && !error && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
        {error && <p className="field-error">{error}</p>}
      </div>
    );
  },
);

export const TextAreaField = forwardRef<HTMLTextAreaElement, AreaProps>(
  function TextAreaField({ label, error, hint, id, ...props }, ref) {
    const inputId = id ?? props.name;
    return (
      <div>
        <label htmlFor={inputId} className="field-label">
          {label}
        </label>
        <textarea
          id={inputId}
          ref={ref}
          rows={4}
          className="field-input resize-y"
          aria-invalid={!!error}
          {...props}
        />
        {hint && !error && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
        {error && <p className="field-error">{error}</p>}
      </div>
    );
  },
);
