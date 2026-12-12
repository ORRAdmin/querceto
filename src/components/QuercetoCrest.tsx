import React from "react";
import Image from "next/image";

interface QuercetoCrestProps {
  className?: string;
}

/**
 * Official QUERCETO Maltese–Florentine metallic gold emblem extracted from the label.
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
