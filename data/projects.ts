export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  location: string;
  scope: string;
  disciplines: string[];
  services: string[];
  description: string;
  image: string;
  imageAlt: string;
  gallery: ProjectImage[];
  built?: boolean;
}

// EDITAR AQUÍ: proyectos reales del estudio. Las imágenes están en /public/images/projects.
export const projects: Project[] = [
  {
    slug: "vivienda-los-titanes",
    name: "Vivienda Los Titanes",
    category: "Residencial",
    location: "Los Titanes, Canelones",
    scope: "Diseño y modelado BIM ",
    disciplines: ["Arquitectura", "Estructuras"],
    services: ["Diseño arquitectónico", "Modelado de arquitectura", "Modelado de estructuras"],
    description:
      "Vivienda costera de dos niveles con galería perimetral en planta baja, balcón en planta alta y revestimiento en madera, desarrollada en BIM desde el anteproyecto hasta la obra terminada. En planta baja integra estar, comedor, cocina y un sector de parrillero exterior, respetando el entorno existente.",
    image: "/images/projects/vivienda-los-titanes/02-fachada.png",
    imageAlt: "Fotografía de la vivienda Los Titanes ya construida, fachada de madera con balcón",
    built: true,
    gallery: [
      {
        src: "/images/projects/vivienda-los-titanes/04-axo-arq.jpg",
        alt: "Modelo BIM axonométrico de arquitectura de la vivienda Los Titanes",
      },
      {
        src: "/images/projects/vivienda-los-titanes/07-fachada-foto1.jpg",
        alt: "Fotografía de la fachada principal de la vivienda ya construida",
      },
      {
        src: "/images/projects/vivienda-los-titanes/08-costado.jpg",
        alt: "Fotografía del costado de la vivienda construida, con galería y deck de madera",
      },
      {
        src: "/images/projects/vivienda-los-titanes/09-fachada-foto2.jpg",
        alt: "Fotografía adicional de la fachada de la vivienda terminada",
      },
      {
        src: "/images/projects/vivienda-los-titanes/06-planta-baja.jpg",
        alt: "Planta baja con estar, comedor, cocina y sector de parrillero",
      },
      {
        src: "/images/projects/vivienda-los-titanes/05-axo-estructura.jpg",
        alt: "Modelo BIM axonométrico de la estructura de la vivienda",
      },
      {
        src: "/images/projects/vivienda-los-titanes/03-arq-axo.jpg",
        alt: "Vista axonométrica del modelo de arquitectura de la vivienda",
      },
      {
        src: "/images/projects/vivienda-los-titanes/02-fachada.png",
        alt: "Render de estudio de la fachada de la vivienda",
      },
      {
        src: "/images/projects/vivienda-los-titanes/fachada-sureste.png",
        alt: "Render de estudio de la fachada de la vivienda",
      },
    ],
  },
  {
    slug: "edificio-usos-mixtos",
    name: "Edificio de Usos Mixtos",
    category: "Usos mixtos",
    location: "Uruguay",
    scope: "Coordinación BIM multidisciplinaria de edificio en altura",
    disciplines: ["Arquitectura", "Estructuras", "MEP"],
    services: [
      "Modelado de arquitectura",
      "Modelado de estructuras",
      "Modelado MEP",
      "Coordinación BIM",
      "Clash Detection",
    ],
    description:
      "Edificio en altura con oficinas y unidades de vivienda, con dos niveles de subsuelo destinados a estacionamiento. El modelo integra arquitectura, estructura de hormigón armado, instalaciones sanitarias, eléctricas y de climatización en un único entorno BIM coordinado.",
    image: "/images/projects/edificio-usos-mixtos/cover.jpg",
    imageAlt: "Modelo BIM del edificio de usos mixtos, vista axonométrica de la fachada vidriada",
    gallery: [
      {
        src: "/images/projects/edificio-usos-mixtos/cover.jpg",
        alt: "Modelo BIM de arquitectura del edificio, vista axonométrica exterior",
      },
      {
        src: "/images/projects/edificio-usos-mixtos/07-arq-seccion.jpg",
        alt: "Sección axonométrica del edificio mostrando plantas de oficinas, viviendas y subsuelos",
      },
      {
        src: "/images/projects/edificio-usos-mixtos/02-estructura.jpg",
        alt: "Modelo BIM de la estructura de hormigón armado del edificio",
      },
      {
        src: "/images/projects/edificio-usos-mixtos/03-sanitaria.jpg",
        alt: "Modelo BIM de instalaciones sanitarias coordinado con arquitectura y estructura",
      },
      {
        src: "/images/projects/edificio-usos-mixtos/04-sanitaria-2.jpg",
        alt: "Vista adicional del modelo de instalaciones sanitarias del edificio",
      },
      {
        src: "/images/projects/edificio-usos-mixtos/05-sanitaria-detalle.jpg",
        alt: "Detalle de coordinación de redes sanitarias por planta",
      },
      {
        src: "/images/projects/edificio-usos-mixtos/08-clima.jpg",
        alt: "Modelo BIM de la instalación de climatización del edificio",
      },
      {
        src: "/images/projects/edificio-usos-mixtos/06-electrica.jpg",
        alt: "Modelo BIM del tendido eléctrico en cielorraso",
      },
      {
        src: "/images/projects/edificio-usos-mixtos/09-planta.jpg",
        alt: "Planta arquitectónica de una unidad de vivienda del edificio",
      },
      {
        src: "/images/projects/edificio-usos-mixtos/10-planta-2.jpg",
        alt: "Planta arquitectónica adicional del edificio",
      },
      {
        src: "/images/projects/edificio-usos-mixtos/11-detalle-bano.jpg",
        alt: "Detalle constructivo de baño del edificio",
      },
    ],
  },
  {
    slug: "vivienda-la-paloma",
    name: "Vivienda La Paloma",
    category: "Residencial",
    location: "La Paloma, Rocha",
    scope: "Diseño y modelado BIM de vivienda de descanso",
    disciplines: ["Arquitectura"],
    services: ["Diseño arquitectónico", "Modelado de arquitectura"],
    description:
      "Vivienda de madera elevada sobre pilotes, integrada al monte nativo de la costa de Rocha. Una galería perimetral conecta los ambientes interiores con el paisaje, con un volumen que se pliega para diferenciar el sector social del privado.",
    image: "/images/projects/vivienda-la-paloma/cover.png",
    imageAlt: "Render exterior de la vivienda La Paloma, casa de madera sobre pilotes entre pinos",
    built:false,
    gallery: [
      {
        src: "/images/projects/vivienda-la-paloma/cover.png",
        alt: "Render exterior de la vivienda entre pinos, con galería de madera sobre pilotes",
      },
      {
        src: "/images/projects/vivienda-la-paloma/02-interior.png",
        alt: "Render del interior de la vivienda La Paloma",
      },
      {
        src: "/images/projects/vivienda-la-paloma/03-axo.jpg",
        alt: "Modelo BIM axonométrico de la vivienda, mostrando la estructura sobre pilotes",
      },
      {
        src: "/images/projects/vivienda-la-paloma/04-planta.jpg",
        alt: "Planta arquitectónica de la vivienda La Paloma",
      },
      {
        src: "/images/projects/vivienda-la-paloma/05-corte.jpg",
        alt: "Corte constructivo de la vivienda La Paloma",
      },
    ],
  },
  {
    slug: "liceo-pdu",
    name: "Liceo PDU",
    category: "Educación",
    location: "Paysandu, Uruguay",
    scope: "Modelado BIM multidisciplinario de centro educativo",
    disciplines: ["Arquitectura", "Estructuras", "MEP"],
    services: [
      "Modelado de arquitectura",
      "Modelado de estructuras",
      "Modelado MEP",
      "Coordinación BIM",
    ],
    description:
      "Complejo educativo de varios cuerpos con aulas, patio deportivo cubierto y áreas comunes, modelado en BIM para coordinar arquitectura, estructura de hormigón armado e instalaciones antes del inicio de obra.",
    image: "/images/projects/liceo-pdu/cover.jpg",
    imageAlt: "Modelo BIM del liceo, vista axonométrica del conjunto con patio deportivo",
    gallery: [
      {
        src: "/images/projects/liceo-pdu/cover.jpg",
        alt: "Vista axonométrica general del conjunto educativo con patio deportivo",
      },
      {
        src: "/images/projects/liceo-pdu/02-arquitectura.jpg",
        alt: "Modelo BIM de arquitectura del liceo",
      },
      {
        src: "/images/projects/liceo-pdu/03-estructura.jpg",
        alt: "Modelo BIM de la estructura de hormigón armado del liceo",
      },
      {
        src: "/images/projects/liceo-pdu/04-mep.jpeg",
        alt: "Modelo BIM de instalaciones del liceo",
      },
      {
        src: "/images/projects/liceo-pdu/05-mep-2.jpg",
        alt: "Vista adicional del modelo de instalaciones del liceo",
      },
    ],
  },
  {
    slug: "udai-tacuarembo",
    name: "UDAI Tacuarembó",
    category: "Corporativo",
    location: "Tacuarembó, Uruguay",
    scope: "Modelado BIM multidisciplinario de programa corporativo",
    disciplines: ["Arquitectura", "Estructuras", "MEP"],
    services: ["Modelado MEP", "Coordinación BIM", "Clash Detection"],
    description:
      "Modelo de instalaciones sanitarias, agua caliente, incendio y pluviales de un centro de salud, coordinado con arquitectura para reducir interferencias antes de la ejecución en obra.",
    image: "/images/projects/udai-tacuarembo/cover.jpg",
    imageAlt: "Modelo BIM de instalaciones sanitarias del centro de salud UDAI Tacuarembó",
    gallery: [
      {
        src: "/images/projects/udai-tacuarembo/cover.jpg",
        alt: "Modelo BIM color codificado de las redes sanitarias, agua caliente e incendio",
      },
      {
        src: "/images/projects/udai-tacuarembo/02-san-1.jpg",
        alt: "Vista adicional del modelo de instalaciones sanitarias coordinado con arquitectura",
      },
      {
        src: "/images/projects/udai-tacuarembo/03-san-2.jpg",
        alt: "Detalle del modelo de instalaciones sanitarias del centro de salud",
      },
    ],
  },
  {
    slug: "nave-industrial",
    name: "Nave Industrial",
    category: "Industria",
    location: "Uruguay",
    scope: "Modelado estructural BIM de nave industrial",
    disciplines: ["Estructuras"],
    services: ["Modelado de estructuras", "Cómputos métricos"],
    description:
      "Estructura metálica de gran luz con cubierta a dos aguas, modelada en BIM junto con su fundación de hormigón armado. El modelo permitió extraer cómputos métricos precisos de cada elemento estructural antes de la fabricación.",
    image: "/images/projects/nave-industrial/cover.jpg",
    imageAlt: "Modelo BIM de la estructura metálica de la nave industrial",
    gallery: [
      {
        src: "/images/projects/nave-industrial/cover.jpg",
        alt: "Vista axonométrica de la estructura metálica de la nave industrial",
      },
      {
        src: "/images/projects/nave-industrial/02-plano.jpg",
        alt: "Plano de fundaciones de la nave industrial con cómputos de hormigón",
      },
      {
        src: "/images/projects/nave-industrial/03-plano-2.jpg",
        alt: "Plano estructural adicional de la nave industrial",
      },
    ],
  },
  {
    slug: "casa-maldonado",
    name: "Casa Maldonado",
    category: "Residencial",
    location: "Maldonado, Uruguay",
    scope: "Diseño modelado BIM y documentación ejecutiva de vivienda unifamiliar",
    disciplines: ["Arquitectura", "Estructuras"],
    services: ["Diseño arquitectónico", "Modelado de arquitectura", "Modelado de estructuras"],
    description:
      "Vivienda de un nivel de aproximadamente 98 m², desarrollada en BIM desde el anteproyecto hasta el detalle constructivo. El modelo integra arquitectura y estructura, con documentación ejecutiva de terminaciones de baños y cocina.",
    image: "/images/projects/casa-maldonado/casa maldonado exterior costado.png",
    imageAlt: "Modelo BIM axonométrico de Casa Maldonado, vivienda de un nivel con patio interno",
    built:false,
    gallery: [
      {
        src: "/images/projects/casa-maldonado/cover.jpg",
        alt: "Vista axonométrica del modelo BIM de Casa Maldonado",
      },
      {
        src: "/images/projects/casa-maldonado/02-estructura-axo.jpg",
        alt: "Modelo BIM de la estructura de Casa Maldonado",
      },
      {
        src: "/images/projects/casa-maldonado/03-planta.jpg",
        alt: "Planta arquitectónica de Casa Maldonado con dormitorios, estar-comedor y patio interno",
      },
      {
        src: "/images/projects/casa-maldonado/04-detalle-bano-corte.jpg",
        alt: "Detalle constructivo en corte de uno de los baños",
      },
      {
        src: "/images/projects/casa-maldonado/05-detalle-bano-planta.jpg",
        alt: "Detalle constructivo en planta de los baños",
      },
      {
        src: "/images/projects/casa-maldonado/casa maldonado exterior costado.png",
        alt: "Render casa costado",
      },
      {
        src: "/images/projects/casa-maldonado/casa maldonado exterior frente.png",
        alt: "Render casa frente",
      },
    ],
  },
  {
    slug: "vivienda-mariana",
    name: "Vivienda Sayago",
    category: "Remodelación",
    location: "Montevideo, Uruguay",
    scope: "Ampliación y remodelación de cocina-estar",
    disciplines: ["Arquitectura"],
    services: ["Diseño arquitectónico", "Modelado de arquitectura"],
    description:
      "Ampliación de una vivienda existente que integra cocina, comedor y estar en un espacio continuo.",
    image: "/images/projects/vivienda-mariana/cover.png",
    imageAlt: "Render exterior de la ampliación de Vivienda Mariana",
    built:true,
    gallery: [
      {
        src: "/images/projects/vivienda-mariana/cover.png",
        alt: "Render exterior de la ampliación, con acceso desde el patio",
      },
      {
        src: "/images/projects/vivienda-mariana/03-estar-comedor.png",
        alt: "Render del estar-comedor de la ampliación, con pilar metálico visto",
      },
      {
        src: "/images/projects/vivienda-mariana/02-cocina.png",
        alt: "Render de la cocina integrada al estar-comedor",
      },
      {
        src: "/images/projects/vivienda-mariana/08-foto-fachada.jpg",
        alt: "Fotografía del frente de la vivienda terminada, con acceso y cerramiento corredizo",
      },
      {
        src: "/images/projects/vivienda-mariana/vivienda-sayago.jpeg",
        alt: "Fotografía de la cocina terminada, con muebles de madera y alacenas blancas",
      },
      {
        src: "/images/projects/vivienda-mariana/10-foto-cocina-estar.jpg",
        alt: "Fotografía de la cocina integrada al estar-comedor ya construido",
      },
      {
        src: "/images/projects/vivienda-mariana/11-foto-pilar.jpg",
        alt: "Fotografía de la cocina con el pilar y la viga metálica vistos",
      },
      {
        src: "/images/projects/vivienda-mariana/06-planta.jpg",
        alt: "Planta de la ampliación con cocina, comedor y estar",
      },
      {
        src: "/images/projects/vivienda-mariana/07-corte.jpg",
        alt: "Corte constructivo de la ampliación",
      },
      {
        src: "/images/projects/vivienda-mariana/04-axo-cocina.jpg",
        alt: "Modelo BIM axonométrico de la cocina",
      },
      {
        src: "/images/projects/vivienda-mariana/05-axo-cocina-2.jpg",
        alt: "Vista adicional del modelo BIM de la cocina",
      },
    ],
  },
  {
    slug: "cabanas-portezuelo",
    name: "Cabañas Portezuelo",
    category: "Turismo",
    location: "Portezuelo, Maldonado",
    scope: "Diseño de complejo turístico de cabañas",
    disciplines: ["Arquitectura"],
    services: ["Diseño arquitectónico", "Desarrollo de proyectos"],
    description:
      "Conjunto de cabañas de madera integradas al bosque nativo de Portezuelo, pensadas para uso turístico a partir de un módulo repetible con galería exterior y cubierta a dos aguas.",
    image: "/images/projects/cabanas-portezuelo/cover.jpg",
    imageAlt: "Vista aérea del conjunto de cabañas Portezuelo entre el bosque nativo",
    built:false,
    gallery: [
      {
        src: "/images/projects/cabanas-portezuelo/cover.jpg",
        alt: "Vista aérea del conjunto de cabañas entre el bosque nativo",
      },
      {
        src: "/images/projects/cabanas-portezuelo/02-exterior-1.jpg",
        alt: "Render exterior de una de las cabañas, con galería de madera",
      },
      {
        src: "/images/projects/cabanas-portezuelo/03-exterior-2.jpg",
        alt: "Render exterior adicional de una cabaña del conjunto",
      },
      {
        src: "/images/projects/cabanas-portezuelo/04-exterior-3.jpg",
        alt: "Vista exterior de otra cabaña del conjunto turístico",
      },
      {
        src: "/images/projects/cabanas-portezuelo/05-exterior-4.jpg",
        alt: "Vista exterior adicional del conjunto de cabañas",
      },
      {
        src: "/images/projects/cabanas-portezuelo/06-interior-sala-v2.jpg",
        alt: "Render del living de una de las cabañas",
      },

      {
        src: "/images/projects/cabanas-portezuelo/08-interior-dormitorio-v2.jpg",
        alt: "Render del dormitorio de una de las cabañas",
      },
      {
        src: "/images/projects/cabanas-portezuelo/09-plantas-fachadas.jpg",
        alt: "Lámina con planta baja, planta de techos y las cuatro fachadas de la cabaña",
      },
      {
        src: "/images/projects/cabanas-portezuelo/10-cortes.jpg",
        alt: "Lámina con los cuatro cortes de la cabaña",
      },
    ],
  },
  {
    // EDITAR: nombre, ubicación y descripción son provisorios.
    slug: "vivienda-atardecer",
    name: "Vivienda Atardecer",
    category: "Residencial",
    location: "Paysandu, Uruguay",
    scope: "Diseño de vivienda unifamiliar de una planta",
    disciplines: ["Arquitectura"],
    services: ["Diseño arquitectónico", "Renders", "Desarrollo de proyectos"],
    description:
      "Vivienda unifamiliar de una planta con cubierta plana y gran alero, living-comedor y cocina integrados con aberturas corredizas hacia el deck, y parrillero exterior. Los espacios interiores buscan luz natural y continuidad con el jardín.",
    image: "/images/projects/vivienda-atardecer/cover.webp",
    imageAlt: "Render exterior de una vivienda de una planta con deck de madera y parrillero al atardecer",
    built: false,
    gallery: [
      {
        src: "/images/projects/vivienda-atardecer/cover.webp",
        alt: "Render exterior de la vivienda con deck, aberturas corredizas y parrillero al atardecer",
      },
      {
        src: "/images/projects/vivienda-atardecer/02-interior-cocina.webp",
        alt: "Render interior de la cocina con isla de mármol y muebles de madera",
      },
      {
        src: "/images/projects/vivienda-atardecer/03-interior-estar.webp",
        alt: "Render interior del estar con hogar a leña y vista al jardín",
      },
      {
        src: "/images/projects/vivienda-atardecer/04-planta-general.jpg",
        alt: "Planta general del predio con vivienda, deck, garage y retiros",
      },
      {
        src: "/images/projects/vivienda-atardecer/05-planta.jpg",
        alt: "Planta acotada de la vivienda con tres dormitorios, estar-comedor, cocina y deck",
      },
      {
        src: "/images/projects/vivienda-atardecer/06-corte-longitudinal.jpg",
        alt: "Corte longitudinal por dormitorio, baño, cocina y estar",
      },
      {
        src: "/images/projects/vivienda-atardecer/07-corte-transversal.jpg",
        alt: "Corte transversal por la cocina y el parrillero",
      },
      {
        src: "/images/projects/vivienda-atardecer/08-axonometria.jpg",
        alt: "Axonometría del modelo BIM de la vivienda y su predio",
      },
    ],
  },
  {
    slug: "viviendas-contenedores",
    name: "Viviendas en Contenedores",
    category: "Modular",
    location: "Uruguay",
    scope: "Diseño y modelado BIM de viviendas en contenedores marítimos",
    disciplines: ["Arquitectura"],
    services: ["Diseño arquitectónico", "Modelado de arquitectura"],
    description:
      "Propuestas de vivienda a partir de contenedores marítimos de 20 y 40 pies. Cada módulo integra dormitorio, cocina y baño en un espacio compacto, con deck exterior, adaptable a entornos de playa o campo.",
    image: "/images/projects/contenedores/08-render-20-playa.jpg",
    imageAlt: "Render del contenedor de 20 pies con deck en la playa",
    built:false,
    gallery: [
      {
        src: "/images/projects/contenedores/cover.jpg",
        alt: "Axonometría BIM de la vivienda en contenedor de 40 pies",
      },
      {
        src: "/images/projects/contenedores/02-planta-40.jpg",
        alt: "Planta de la vivienda en contenedor de 40 pies",
      },
      {
        src: "/images/projects/contenedores/03-planta-20.jpg",
        alt: "Planta de la vivienda en contenedor de 20 pies con deck",
      },
      {
        src: "/images/projects/contenedores/04-axo-20.jpg",
        alt: "Axonometría del contenedor de 20 pies con deck y pérgola",
      },
      {
        src: "/images/projects/contenedores/05-axo-20-interior.jpg",
        alt: "Axonometría seccionada del contenedor de 20 pies mostrando el interior",
      },
      {
        src: "/images/projects/contenedores/06-render-bano.jpg",
        alt: "Render en corte del baño y la kitchenette del contenedor",
      },
      {
        src: "/images/projects/contenedores/07-render-40-playa.jpg",
        alt: "Render aéreo en corte del contenedor de 40 pies en entorno de playa",
      },
      {
        src: "/images/projects/contenedores/08-render-20-playa.jpg",
        alt: "Render del contenedor de 20 pies con deck en la playa",
      },
      {
        src: "/images/projects/contenedores/09-render-20-rojo.jpg",
        alt: "Render del contenedor de 20 pies color rojo con pérgola y deck en un parque",
      },
    ],
  },
];
