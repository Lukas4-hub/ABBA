"use client";

import { Layers } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { technologies } from "@/data/technologies";

export default function Technologies() {
  return (
    <section className="border-y border-graphite-200 bg-white py-16">
      <Container>
        <Reveal>
          <p className="mb-8 text-center font-mono text-xs font-semibold uppercase tracking-[0.2em] text-graphite-400">
            Herramientas y estándares que utilizamos
          </p>
        </Reveal>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {technologies.map((tech, index) => (
            <Reveal key={tech} delay={(index % 5) * 0.05} y={12}>
              <span className="inline-flex items-center gap-2 rounded-full border border-graphite-200 bg-graphite-50 px-4 py-2 text-sm font-medium text-graphite-700 transition-colors hover:border-petrol-700 hover:text-petrol-700">
                <Layers className="h-3.5 w-3.5 text-copper-500" aria-hidden="true" />
                {tech}
              </span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
