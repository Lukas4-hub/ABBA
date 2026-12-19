import Image from "next/image";
import Link from "next/link";

// Logo de la empresa: archivo en /public/images/logo.jpg (reemplazar el archivo para cambiarlo).
// El logo tiene fondo blanco propio, por lo que se ve bien tanto sobre fondos claros como oscuros.
export default function Logo({ size = 60 }: { size?: number; light?: boolean }) {
  return (
    <Link
      href="/#inicio"
      className="group inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded-md"
      aria-label="AB_Arquitectos — Inicio"
    >
      <Image
        src="/images/logo.jpg"
        alt="Logo de AB_Arquitectos"
        width={size}
        height={size}
        quality={95}
        priority
        className="rounded-md transition-opacity duration-300 group-hover:opacity-90"
      />
    </Link>
  );
}
