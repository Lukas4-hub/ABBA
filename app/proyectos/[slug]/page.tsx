import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Layers, MapPin, Ruler } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectGallery from "@/components/ui/ProjectGallery";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Proyecto no encontrado" };
  return {
    title: project.name,
    description: project.description,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const otherProjects = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <Header />
      <main className="bg-white pt-24">
        <ProjectGallery
          cover={{ src: project.image, alt: project.imageAlt }}
          gallery={project.gallery}
        >
          <Container className="relative -mt-24 pb-6">
            <div className="rounded-2xl bg-white p-8 shadow-xl md:p-10">
              <Link
                href="/#proyectos"
                className="inline-flex items-center gap-2 text-sm font-medium text-petrol-700 hover:text-copper-500"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Volver a proyectos
              </Link>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-block rounded-full bg-petrol-700/5 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-petrol-700">
                  {project.category}
                </span>
                {project.built && (
                  <span className="inline-block rounded-full bg-petrol-900 px-3 py-1 text-xs font-medium text-white">
                    Obra construida
                  </span>
                )}
                {project.built === false && (
                  <span className="inline-block rounded-full bg-copper-500 px-3 py-1 text-xs font-medium text-white">
                    En proceso
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-semibold text-graphite-900 md:text-4xl">
                {project.name}
              </h1>

              <div className="mt-6 grid grid-cols-1 gap-4 border-y border-graphite-100 py-6 sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-copper-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-graphite-400">Ubicación</p>
                    <p className="text-sm font-medium text-graphite-800">{project.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Ruler className="h-5 w-5 text-copper-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-graphite-400">Alcance</p>
                    <p className="text-sm font-medium text-graphite-800">{project.scope}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Layers className="h-5 w-5 text-copper-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-graphite-400">Disciplinas</p>
                    <p className="text-sm font-medium text-graphite-800">
                      {project.disciplines.join(", ")}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-6 max-w-3xl text-base leading-relaxed text-graphite-600 md:text-lg">
                {project.description}
              </p>

              <div className="mt-8">
                <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-graphite-500">
                  Servicios realizados
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full bg-graphite-100 px-3 py-1.5 text-sm font-medium text-graphite-700"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <Button href="/#contacto" variant="primary">
                  Consultar por un proyecto similar
                </Button>
              </div>
            </div>
          </Container>
        </ProjectGallery>

        {otherProjects.length > 0 && (
          <section className="bg-graphite-50 py-20">
            <Container>
              <h2 className="font-display text-2xl font-semibold text-graphite-900">
                Otros proyectos
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {otherProjects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/proyectos/${p.slug}`}
                    className="group overflow-hidden rounded-xl border border-graphite-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-petrol-400"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="font-mono text-[11px] uppercase tracking-wide text-graphite-400">
                        {p.category}
                      </p>
                      <h3 className="mt-1 font-display text-base font-semibold text-graphite-900">
                        {p.name}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
