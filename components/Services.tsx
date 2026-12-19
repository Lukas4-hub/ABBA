"use client";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";
import { serviceCategories } from "@/data/services";

export default function Services() {
  return (
    <section id="servicios" className="relative bg-graphite-50 py-24 md:py-32">
      <Container>
        <SectionTitle
          eyebrow="Servicios"
          title="Soluciones integrales para arquitectura y BIM"
          description="Acompañamos cada etapa del proyecto, desde el diseño conceptual hasta la ejecución en obra y la gestión digital de activos."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((category, index) => (
            <ServiceCard
              key={category.slug}
              icon={category.icon}
              code={category.code}
              title={category.title}
              intro={category.intro}
              services={category.services}
              index={index}
            />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Button href="/#contacto" variant="secondary">
            Consultar por un servicio
          </Button>
        </div>
      </Container>
    </section>
  );
}
