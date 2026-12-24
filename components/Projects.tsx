"use client";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects, type Project } from "@/data/projects";

// Orden de la grilla: obras construidas, en proceso y, por último, modelos BIM
// (los que no tienen el campo `built`). Dentro de cada grupo se respeta el
// orden de data/projects.ts.
function groupOrder(project: Project) {
  if (project.built === true) return 0;
  if (project.built === false) return 1;
  return 2;
}

const sortedProjects = [...projects].sort((a, b) => groupOrder(a) - groupOrder(b));

export default function Projects() {
  return (
    <section id="proyectos" className="relative bg-graphite-50 py-24 md:py-32">
      <Container>
        <SectionTitle
          eyebrow="Proyectos"
          title="Proyectos que combinan diseño y coordinación digital"

        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sortedProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
