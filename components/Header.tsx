"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { navLinks } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolledState, setScrolledState] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Fuera de la home no hay hero oscuro detrás del header, así que se
  // muestra siempre en su estado "sólido" (fondo blanco, textos oscuros).
  const scrolled = scrolledState || !isHome;

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolledState(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // En el celular no se depende del salto nativo al ancla: con el menú abierto el
  // scroll de la página está bloqueado y algunos navegadores ignoran el salto.
  // Se cierra el menú, se libera el scroll y recién ahí se desplaza a la sección.
  function handleMobileNav(event: MouseEvent<HTMLAnchorElement>, href: string) {
    setMenuOpen(false);
    const section = document.getElementById(href.split("#")[1]);
    if (!isHome || !section) return; // fuera de la home, navegación normal
    event.preventDefault();
    document.body.style.overflow = "";
    window.history.pushState(null, "", href);
    requestAnimationFrame(() => section.scrollIntoView({ behavior: "smooth" }));
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <Logo light={!scrolled && !menuOpen} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-copper-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded ${
                scrolled ? "text-graphite-700" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="/#contacto" variant="primary" className="!px-5 !py-3 text-xs">
            Solicitar una consulta
          </Button>
        </div>

        <button
          type="button"
          className={`flex h-10 w-10 items-center justify-center rounded-lg lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 ${
            scrolled || menuOpen ? "text-graphite-900" : "text-white"
          }`}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain bg-white shadow-lg lg:hidden"
            aria-label="Navegación móvil"
          >
            <div className="flex flex-col gap-1 px-6 pb-6 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleMobileNav(event, link.href)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-graphite-800 transition-colors hover:bg-graphite-50 hover:text-petrol-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3">
                <a
                  href="/#contacto"
                  onClick={(event) => handleMobileNav(event, "/#contacto")}
                  className="flex w-full items-center justify-center rounded-full bg-copper-500 px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 focus-visible:ring-offset-2"
                >
                  Solicitar una consulta
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
