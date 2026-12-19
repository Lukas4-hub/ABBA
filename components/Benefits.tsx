"use client";

import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { benefits } from "@/data/technologies";

export default function Benefits() {
  return (
    <section className="relative overflow-hidden bg-petrol-900 py-24 md:py-32">
      <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative">
        <SectionTitle
          eyebrow="Beneficios"
          title="Por qué trabajar con metodología BIM"
          description="La implementación de BIM transforma la manera en que se diseñan, coordinan y construyen los proyectos."
          light
        />

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-2">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={(index % 4) * 0.06}>
              <div className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-copper-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-graphite-300">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
