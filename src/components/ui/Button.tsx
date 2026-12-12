import React from "react";
import Link from "next/link";

type ButtonVariant = "gold" | "outline-gold" | "forest" | "outline-forest";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  gold:
    "bg-gradient-to-r from-gold via-gold-light to-gold text-nocturne border border-gold-light/80 hover:brightness-105 shadow-[0_6px_24px_rgba(215,165,62,0.22)] transition-all duration-300",
  "outline-gold":
    "bg-transparent text-gold-light border border-gold/55 hover:border-gold-light hover:bg-gold/10 transition-all duration-300",
  forest:
    "bg-forest text-ivory border border-forest hover:bg-nocturne transition-colors duration-300",
  "outline-forest":
    "bg-transparent text-forest border border-forest/40 hover:border-forest hover:bg-forest/5 transition-colors duration-300",
};

export function Button({
  href,
  onClick,
  type = "button",
  variant = "gold",
  children,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] cursor-pointer";
  const classes = `${base} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
