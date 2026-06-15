interface ImagePlaceholderProps {
  /** Relacion de aspecto del area reservada, ej. "3/4" o "1/1". */
  ratio?: string;
  className?: string;
}

/**
 * Area vacia reservada para una imagen real.
 * No dibuja nada: solo mantiene el espacio para que el layout no colapse.
 * Reemplaza su uso por <Image /> cuando agregues fotos en /public/images.
 */
export default function ImagePlaceholder({
  ratio = "3/4",
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`w-full ${className}`}
      style={{ aspectRatio: ratio }}
      aria-hidden="true"
    />
  );
}
