"use client";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-petrol-800 py-20 md:py-28">
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-copper-500/20 blur-[120px]"
        aria-hidden="true"
      />
      <Container className="relative flex flex-col items-center text-center">
        <Reveal>
          <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[2.6rem]">
            Conversemos sobre tu próximo proyecto
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-balance text-base leading-relaxed text-graphite-200 md:text-lg">
            Contanos qué necesitás y analizaremos cómo aplicar arquitectura,
            coordinación BIM y herramientas digitales para mejorar su
            desarrollo.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="/#contacto" variant="primary">
              Solicitar una consulta
            </Button>
            <Button href={siteConfig.whatsappLink} variant="ghost">
              Contactar por WhatsApp
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
