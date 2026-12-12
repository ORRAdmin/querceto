import Link from "next/link";
import { QuercetoCrest } from "@/components/QuercetoCrest";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-nocturne-glow flex min-h-[78vh] items-center justify-center px-6 pt-32 pb-20 text-center">
      <div className="max-w-lg">
        <QuercetoCrest className="mx-auto h-16 w-16" />
        <p className="mt-6 text-[10.5px] font-medium uppercase tracking-[0.28em] text-gold-light">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-display text-3xl tracking-[0.06em] text-ivory sm:text-4xl">
          Return to Tenuta di Querceto
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ivory/75">
          The page you are looking for has moved or is no longer available. Explore our
          Tuscan extra virgin olive oil collection below.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2.5 bg-gradient-to-r from-gold via-gold-light to-gold px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-nocturne"
        >
          Return Home
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
