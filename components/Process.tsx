"use client";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { processSteps } from "@/data/technologies";

export default function Process() {
  return (
    <section id="metodologia" className="relative bg-white py-24 md:py-32">
      <Container>
        <SectionTitle
          eyebrow="Metodología"
          title="Un proceso claro, de principio a fin"
          description="Trabajamos con un flujo de trabajo estructurado en ocho etapas que asegura calidad, trazabilidad y cumplimiento de estándares en cada proyecto."
        />

        <div className="relative mt-16">
          <div
            className="absolute left-6 top-0 h-full w-px bg-graphite-200"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <div className="relative flex items-start gap-6 pl-0">
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-petrol-700 bg-white font-display text-sm font-bold text-petrol-700">
                    {step.number}
                  </span>
                  <div className="flex-1 rounded-xl border border-graphite-100 bg-graphite-50 p-6 pt-4 md:max-w-2xl">
                    <h3 className="font-display text-xl font-semibold text-graphite-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-graphite-600 md:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
