"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-graphite-200 bg-white"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-petrol-950/70 via-petrol-950/0 to-petrol-950/0" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-petrol-700 backdrop-blur">
          {project.category}
        </span>
        {project.built && (
          <span className="absolute right-4 top-4 rounded-full bg-petrol-900/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
            Obra construida
          </span>
        )}
        {project.built === false && (
          <span className="absolute right-4 top-4 rounded-full bg-copper-500/90 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
            En proceso
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-graphite-900">
          {project.name}
        </h3>
        <p className="mt-1 text-xs font-medium text-graphite-400">
          {project.location}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-graphite-600">
          {project.scope}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.disciplines.map((discipline) => (
            <span
              key={discipline}
              className="rounded-full bg-graphite-100 px-2.5 py-1 text-[11px] font-medium text-graphite-600"
            >
              {discipline}
            </span>
          ))}
        </div>
        <Link
          href={`/proyectos/${project.slug}`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-petrol-700 transition-colors hover:text-copper-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-petrol-400 rounded"
        >
          Ver proyecto
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
