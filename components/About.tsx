"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";

const stats = [

  { value: "ISO 19650", label: "Estándares internacionales" },
  { value: "LOD 100–500", label: "Niveles de desarrollo" },
];

export default function About() {
  return (
    <section id="nosotros" className="relative overflow-hidden bg-white py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow="Sobre AB_Arquitectos"
              title="Diseñamos, coordinamos y digitalizamos proyectos"
              description="AB_Arquitectos es un estudio especializado en metodología BIM, dedicado a desarrollar soluciones integrales para la industria AEC. Integramos diseño arquitectónico, gestión de proyectos, construcción y transformación digital para crear proyectos más eficientes, colaborativos y sostenibles."
            />

            <Reveal delay={0.15} className="mt-6">
              <p className="text-base leading-relaxed text-graphite-600 md:text-lg">
                Entendemos BIM como una metodología de trabajo que combina
                conocimiento técnico, coordinación multidisciplinaria,
                automatización de procesos e información confiable durante
                todo el ciclo de vida de un proyecto.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-graphite-100 pt-8">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-xl font-semibold text-petrol-700 md:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-graphite-500">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="blueprint-grid-dark absolute -inset-4 -z-10 rounded-2xl" aria-hidden="true" />
            <div className="relative aspect-[1/1] overflow-hidden rounded-2xl border border-graphite-200">
              <Image
                src="/images/projects/udai-tacuarembo/02-san-1.jpg"
                alt="Modelo BIM de instalaciones sanitarias coordinado con arquitectura y estructura"
                fill
                quality={95}
                // La imagen es apaisada (2:1) y se recorta a cuadrado: se pide
                // un ancho grande para que la parte visible conserve nitidez.
                sizes="(max-width: 1024px) 200vw, 1400px"
                className="object-cover"
              />
            </div>
            <div className="absolute -right-6 -top-6 hidden rotate-3 rounded-xl border border-graphite-200 bg-white px-5 py-4 shadow-xl sm:block">
              <p className="font-mono text-[11px] uppercase tracking-wide text-graphite-400">
                Clash Detection
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-copper-500">
                Antes de llegar a obra
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
