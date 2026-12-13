import React from "react";
import Image from "next/image";

interface QuercetoCrestProps {
  className?: string;
}

/**
 * Official QUERCETO Maltese–Florentine metallic gold emblem.
 */
export function QuercetoCrest({ className = "h-12 w-12" }: QuercetoCrestProps) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`}>
      <Image
        src="/images/querceto-emblem.png"
        alt="QUERCETO Maltese and Florentine Emblem"
        fill
        sizes="112px"
        className="object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
      />
    </span>
  );
}

interface QuercetoLogoProps {
  className?: string;
  priority?: boolean;
}

/**
 * Full official QUERCETO — Tenuta di Querceto brand lockup logo.
 */
export function QuercetoLogo({
  className = "h-20 w-auto",
  priority = false,
}: QuercetoLogoProps) {
  return (
    <Image
      src="/images/querceto-logo.png"
      alt="QUERCETO — Tenuta di Querceto"
      width={788}
      height={664}
      priority={priority}
      className={`object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] ${className}`}
    />
  );
}
