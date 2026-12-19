"use client";

import { Building, Building2, HardHat, Landmark, Ruler, Warehouse } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { clientTypes } from "@/data/technologies";

const icons = [Building2, HardHat, Building, Ruler, Warehouse, Landmark, Building2];

export default function Clients() {
  return (
    <section className="bg-white py-24 md:py-32">
      <Container>
        <SectionTitle
          eyebrow="A quién nos dirigimos"
          title="Trabajamos junto a distintos actores de la industria AEC"
          description="Nos adaptamos a las necesidades de cada organización, desde servicios específicos de modelado hasta la implementación integral de procesos BIM."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clientTypes.map((client, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={client.title} delay={(index % 6) * 0.06}>
                <div className="flex h-full items-start gap-4 rounded-xl border border-graphite-100 bg-graphite-50 p-5 transition-colors hover:border-petrol-700">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-petrol-700/5 text-petrol-700">
                    <Icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-snug text-graphite-900">
                      {client.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-graphite-500">
                      {client.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
