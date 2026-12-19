// EDITAR AQUÍ: agregar o quitar tecnologías / software utilizado por el estudio.
// No se utilizan logotipos protegidos: se representan mediante texto e íconos neutros.
export const technologies: string[] = [
  "Autodesk Revit",
  "Navisworks",
  "Dynamo",
  "AutoCAD",
  "Autodesk Construction Cloud",
  "BIM 360",
  "IFC",
  "Nubes de puntos",
  "Modelos federados",
  "ISO 19650",
];

export interface Benefit {
  title: string;
  description: string;
}

// EDITAR AQUÍ: beneficios de trabajar con metodología BIM.
export const benefits: Benefit[] = [
  { title: "Coordinar disciplinas", description: "Arquitectura, estructuras e instalaciones en un mismo entorno de trabajo." },
  { title: "Detectar interferencias", description: "Identificar conflictos entre modelos antes de que lleguen a obra." },
  { title: "Reducir errores", description: "Menos inconsistencias entre planos gracias a una fuente de información única." },
  { title: "Centralizar información", description: "Un modelo federado como referencia común para todo el equipo." },
  { title: "Mejorar la toma de decisiones", description: "Datos confiables y actualizados disponibles en cada etapa del proyecto." },
  { title: "Optimizar costos", description: "Cómputos más precisos y menor margen de error presupuestario." },
  { title: "Reducir retrabajos", description: "Correcciones tempranas en el modelo evitan cambios costosos en obra." },
  { title: "Gestionar el ciclo de vida del activo", description: "Información útil desde el diseño hasta la operación y el mantenimiento." },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

// EDITAR AQUÍ: etapas de la metodología de trabajo.
export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Relevamiento",
    description:
      "Recopilamos información existente del proyecto o activo: planos, escaneos, documentación previa.",
  },
  {
    number: "02",
    title: "Diagnóstico",
    description:
      "Evaluamos el estado de la información disponible y definimos el alcance técnico del trabajo.",
  },
  {
    number: "03",
    title: "Planificación",
    description:
      "Establecemos el plan de ejecución de BIM (BEP), niveles de desarrollo y responsabilidades.",
  },
  {
    number: "04",
    title: "Modelado",
    description:
      "Desarrollamos los modelos de cada disciplina según los estándares definidos.",
  },
  {
    number: "05",
    title: "Coordinación",
    description:
      "Integramos los modelos federados y detectamos interferencias entre disciplinas.",
  },
  {
    number: "06",
    title: "Validación",
    description:
      "Revisamos calidad, consistencia normativa y cumplimiento del alcance con el equipo del proyecto.",
  },
  {
    number: "07",
    title: "Documentación",
    description:
      "Generamos planos, cómputos y reportes derivados directamente del modelo coordinado.",
  },
  {
    number: "08",
    title: "Entrega y acompañamiento",
    description:
      "Entregamos la información final y acompañamos su uso durante la obra o la operación del activo.",
  },
];

export interface ClientType {
  title: string;
  description: string;
}

// EDITAR AQUÍ: sectores e industrias a los que se dirige la empresa.
export const clientTypes: ClientType[] = [
  {
    title: "Estudios de arquitectura",
    description: "Coordinación BIM y soporte de modelado para equipos de diseño.",
  },
  {
    title: "Constructoras",
    description: "Documentación coordinada que reduce interferencias e imprevistos en obra.",
  },
  {
    title: "Desarrolladores inmobiliarios",
    description: "Información confiable para decidir con mayor certeza en cada etapa.",
  },
  {
    title: "Ingenierías",
    description: "Modelos estructurales y MEP integrados en un entorno común de trabajo.",
  },
  {
    title: "Empresas industriales",
    description: "Digitalización de plantas y activos para gestión y mantenimiento.",
  },
  {
    title: "Organismos públicos",
    description: "Estandarización de procesos y documentación conforme a normativa.",
  },
  {
    title: "Propietarios y operadores de activos",
    description: "Modelos As-Built como base para la gestión del ciclo de vida del activo.",
  },
];

export interface HeroBenefit {
  title: string;
}

export const heroBenefits: HeroBenefit[] = [
  { title: "Coordinación multidisciplinaria" },
  { title: "Reducción de interferencias" },
  { title: "Información centralizada" },
  { title: "Decisiones basadas en datos" },
];
