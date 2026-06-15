interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

/** Etiqueta comercial (Mas vendido, Ideal para probar, etc.). */
export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-spark-gradient px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink shadow-glow ${className}`}
    >
      {children}
    </span>
  );
}
