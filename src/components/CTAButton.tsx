import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-200 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-50";

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-power-orange text-white shadow-glow hover:bg-[#ff7714] hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-power-blue text-white hover:bg-[#1735c4] hover:-translate-y-0.5 active:translate-y-0",
  ghost:
    "border border-white/30 bg-white/5 text-white backdrop-blur hover:bg-white/15",
  whatsapp:
    "bg-power-green text-ink hover:bg-[#7fe04d] hover:-translate-y-0.5 active:translate-y-0",
};

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
}

interface LinkProps extends CommonProps {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
}

interface ButtonProps extends CommonProps {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
}

export default function CTAButton(props: LinkProps | ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
  } = props;
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={(props as ButtonProps).type ?? "button"}
      onClick={(props as ButtonProps).onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
