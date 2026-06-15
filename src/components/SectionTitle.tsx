interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionTitleProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] text-power-orange">
          {eyebrow}
        </span>
      )}
      <h2
        className={`display-heading text-4xl sm:text-5xl md:text-6xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg ${
            light ? "text-white/75" : "text-coal/75"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
