export interface TeamMember {
  name: string;
  role: string;
  education: string[];
  description: string;
  photo: string;
}

// EDITAR AQUÍ: integrantes del equipo. Las fotos están en /public/images/team.
export const team: TeamMember[] = [
  {
    name: "Alejandro Beltrame",
    role: "Arquitecto · Técnico en Construcción · Máster en BIM Management",
    education: [
      "Técnico en Construcción · UTU, Paysandú · 2005",
      "Arquitecto · FADU, Udelar · 2017",
      "Máster Internacional en BIM Management · EADIC, Madrid · 2021–2022",
  
      "Patología y construcción. Metodología de diagnóstico. Terapéutica · Educación Permanente, FADU, Udelar · 2024",
    ],
    description:
      "Más de 10 años de experiencia en proyecto, documentación técnica y dirección de obra, en los sectores público y privado. Especialista en metodología BIM y gestión de la información de proyectos, con formación en patología de la construcción: diagnóstico y terapéutica.",
    photo: "/images/team/alejandro-beltrame-v2.jpg",
  },
];
