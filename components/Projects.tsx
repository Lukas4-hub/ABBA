"use client";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="proyectos" className="relative bg-graphite-50 py-24 md:py-32">
      <Container>
        <SectionTitle
          eyebrow="Proyectos"
          title="Proyectos que combinan diseño y coordinación digital"
          description="Una selección de trabajos donde aplicamos arquitectura, metodología BIM y gestión técnica de proyectos."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
