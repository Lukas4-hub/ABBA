import Link from "next/link";

// Isotipo tipográfico temporal. Reemplazar por <Image src="/images/logo.svg" .../>
// cuando se disponga del logo definitivo de la empresa.
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/#inicio"
      className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded-md"
      aria-label="AB_Arquitectos — Inicio"
    >
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-lg border font-display text-base font-bold tracking-tight transition-colors ${
          light
            ? "border-white/25 text-white"
            : "border-petrol-700/20 bg-petrol-700 text-white"
        }`}
      >
        AB
      </span>
      <span
        className={`font-display text-[1.05rem] font-semibold tracking-tight ${
          light ? "text-white" : "text-graphite-900"
        }`}
      >
        AB<span className="text-copper-500">_</span>Arquitectos
      </span>
    </Link>
  );
}
