"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import type { Service } from "@/data/services";

interface ServiceCardProps {
  icon: LucideIcon;
  code: string;
  title: string;
  intro: string;
  services: Service[];
  index: number;
}

export default function ServiceCard({
  icon: Icon,
  code,
  title,
  intro,
  services,
  index,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-graphite-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-petrol-700 hover:shadow-xl hover:shadow-petrol-900/5"
    >
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-petrol-700/0 transition-colors duration-300 group-hover:bg-petrol-700/5"
        aria-hidden="true"
      />
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-petrol-700/5 text-petrol-700 transition-colors duration-300 group-hover:bg-petrol-700 group-hover:text-white">
          <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <span className="font-mono text-xs font-medium text-graphite-300">
          {code}
        </span>
      </div>

      <h3 className="mt-5 font-display text-lg font-semibold text-graphite-900">
        {title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-graphite-600">
        {intro}
      </p>

      <ul className="mt-5 flex flex-1 flex-col gap-2 border-t border-graphite-100 pt-5">
        {services.map((service) => (
          <li key={service.name} className="flex items-baseline gap-2 text-sm text-graphite-700">
            <span className="h-1 w-1 shrink-0 rounded-full bg-copper-500" aria-hidden="true" />
            {service.name}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
