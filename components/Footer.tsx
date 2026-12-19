import Link from "next/link";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { navLinks, siteConfig } from "@/data/site";
import { serviceCategories } from "@/data/services";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-petrol-950 py-16 text-graphite-300">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-graphite-400">
              Estudio de arquitectura y metodología BIM especializado en
              coordinación de proyectos, gestión de obras y transformación
              digital para la industria AEC.
            </p>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-graphite-300 transition-colors hover:border-copper-500 hover:text-copper-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400"
              aria-label="LinkedIn de AB_Arquitectos"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              Navegación
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-graphite-400 transition-colors hover:text-copper-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              Servicios
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {serviceCategories.map((category) => (
                <li key={category.slug}>
                  <a
                    href="/#servicios"
                    className="text-sm text-graphite-400 transition-colors hover:text-copper-400"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              Contacto
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-graphite-400">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-copper-400" aria-hidden="true" />
                {siteConfig.location}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-copper-400" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-copper-400">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-copper-400" aria-hidden="true" />
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-copper-400">
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-graphite-500 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. Todos los derechos reservados.
          </p>
          <Link href="/politica-de-privacidad" className="hover:text-copper-400">
            Política de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
