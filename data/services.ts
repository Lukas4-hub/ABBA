import type { LucideIcon } from "lucide-react";
import { Building2, Boxes, ScanLine, Calculator, Lightbulb, SearchCheck } from "lucide-react";

export interface Service {
  name: string;
  description: string;
}

export interface ServiceCategory {
  slug: string;
  code: string;
  title: string;
  intro: string;
  icon: LucideIcon;
  services: Service[];
}

// EDITAR AQUÍ: agregar, quitar o modificar categorías y servicios ofrecidos.
export const serviceCategories: ServiceCategory[] = [
  {
    slug: "arquitectura",
    code: "01",
    title: "Arquitectura",
    intro:
      "Diseño y desarrollo de proyectos, desde el partido arquitectónico hasta la obra terminada.",
    icon: Building2,
    services: [
      {
        name: "Diseño arquitectónico",
        description:
          "Desarrollo del proyecto desde el anteproyecto hasta la definición formal y funcional.",
      },
      {
        name: "Desarrollo de proyectos",
        description:
          "Profundización técnica de cada etapa, integrando criterios constructivos desde el inicio.",
      },
      {
        name: "Dirección y gestión de obras",
        description:
          "Seguimiento técnico de la ejecución para asegurar que la obra respete el proyecto y sus plazos.",
      },
    ],
  },
  {
    slug: "modelado-bim",
    code: "02",
    title: "Modelado y coordinación BIM",
    intro:
      "Modelos federados de arquitectura, estructuras y MEP, coordinados para detectar interferencias antes de la obra.",
    icon: Boxes,
    services: [
      {
        name: "Modelado de arquitectura",
        description:
          "Modelos BIM de arquitectura con el nivel de desarrollo (LOD) requerido en cada etapa.",
      },
      {
        name: "Modelado de estructuras",
        description:
          "Modelado estructural coordinado con arquitectura para anticipar conflictos dimensionales.",
      },
      {
        name: "Modelado MEP",
        description:
          "Instalaciones sanitarias, eléctricas, HVAC y contra incendio modeladas en un entorno común.",
      },
      {
        name: "Coordinación BIM",
        description:
          "Integración de modelos de todas las disciplinas en un único entorno de trabajo colaborativo.",
      },
      {
        name: "Clash Detection",
        description:
          "Detección sistemática de interferencias entre disciplinas antes de que lleguen a obra.",
      },
    ],
  },
  {
    slug: "digitalizacion",
    code: "03",
    title: "Digitalización",
    intro:
      "Convertimos activos construidos en información digital confiable, lista para gestionar y operar.",
    icon: ScanLine,
    services: [
      {
        name: "Scan to BIM",
        description:
          "Conversión de nubes de puntos relevadas por escaneo láser en modelos BIM precisos.",
      },
      {
        name: "Activos existentes",
        description:
          "Digitalización de edificios y activos construidos que no cuentan con documentación actualizada.",
      },
      {
        name: "Documentación As-Built",
        description:
          "Documentación que refleja el estado real de la obra ejecutada, no solo lo proyectado.",
      },
      {
        name: "Modelos digitales",
        description:
          "Modelos de referencia para mantenimiento, remodelación o gestión futura del activo.",
      },
    ],
  },
  {
    slug: "informacion-automatizacion",
    code: "04",
    title: "Información y automatización",
    intro:
      "Extraemos y automatizamos la información contenida en los modelos para acelerar decisiones.",
    icon: Calculator,
    services: [
      {
        name: "Cómputos métricos",
        description:
          "Extracción de cantidades directamente desde el modelo BIM, reduciendo errores manuales.",
      },
      {
        name: "Extracción de información",
        description:
          "Reportes y tableros construidos a partir de la información contenida en los modelos.",
      },
      {
        name: "Dynamo",
        description:
          "Rutinas de automatización visual para tareas repetitivas de modelado y control de calidad.",
      },
      {
        name: "Automatización de procesos",
        description:
          "Flujos de trabajo automatizados que reducen tiempos operativos y errores humanos.",
      },
    ],
  },
  {
    slug: "consultoria",
    code: "05",
    title: "Consultoría",
    intro:
      "Acompañamos a organizaciones que buscan incorporar o madurar su uso de BIM y procesos digitales.",
    icon: Lightbulb,
    services: [
      {
        name: "Implementación BIM",
        description:
          "Diseño e implementación de flujos BIM adaptados a la estructura de cada organización.",
      },
      {
        name: "ISO 19650",
        description:
          "Estandarización de la gestión de información conforme a la normativa internacional ISO 19650.",
      },
      {
        name: "Transformación digital",
        description:
          "Consultoría estratégica para incorporar tecnología en los procesos de diseño y construcción.",
      },
      {
        name: "Estandarización de procesos",
        description:
          "Definición de protocolos y estándares internos para sostener la calidad en el tiempo.",
      },
    ],
  },
  {
    slug: "patologias-edilicias",
    code: "06",
    title: "Patologías edilicias",
    intro:
      "Evaluamos el estado de edificios existentes para identificar el origen de sus problemas y definir cómo intervenirlos.",
    icon: SearchCheck,
    services: [
      {
        name: "Diagnóstico de patologías edilicias",
        description:
          "Relevamiento en sitio e identificación de las causas de humedades, fisuras, filtraciones y otros daños.",
      },
      {
        name: "Informes técnicos de patologías",
        description:
          "Informe fundamentado con el relevamiento, las causas detectadas y la propuesta de intervención recomendada.",
      },
    ],
  },
];

// Lista plana de nombres de servicios, usada en el selector del formulario de contacto.
export const allServiceNames: string[] = serviceCategories.flatMap((category) =>
  category.services.map((service) => service.name)
);
