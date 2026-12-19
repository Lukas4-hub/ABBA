"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { heroBenefits } from "@/data/technologies";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden bg-petrol-900 pt-28 pb-20"
    >
      <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-petrol-500/20 blur-[120px]"
        aria-hidden="true"
      />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-sand-300"
          >
            AB_Arquitectos · Montevideo, Uruguay
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Proyecto, direccion y gestion de obra, coordinación BIM y digitalizacion de activos.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-graphite-200"
          >
            Integramos arquitectura y metodología BIM para desarrollar
            proyectos con mayor precisión, coordinación y eficiencia durante
            todo su ciclo de vida.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button href="/#servicios" variant="primary">
              Conocer nuestros servicios
            </Button>
            <Button href="/#contacto" variant="ghost">
              Hablar con un especialista
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-2"
          >
            {heroBenefits.map((benefit) => (
              <div key={benefit.title} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-copper-400" aria-hidden="true" />
                <span className="text-sm text-graphite-200">{benefit.title}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[1/1] w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <Image
              src="/images/projects/vivienda-la-paloma/cover.png"
              alt="Modelo BIM de un edificio de usos mixtos, coordinación de arquitectura, estructura e instalaciones"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-petrol-950/70 via-transparent to-transparent" />
          </div>

  
        </motion.div>
      </Container>
    </section>
  );
}
