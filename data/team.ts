export interface TeamMember {
  name: string;
  role: string;
  description: string;
  photo: string;
}

// EDITAR AQUÍ: integrantes del equipo. Las fotos están en /public/images/team.
export const team: TeamMember[] = [
  {
    name: "Alejandro Beltrame",
    role: "Arquitecto · Técnico en Construcción · Máster en BIM Management",
    description:
      "Más de 10 años de experiencia en proyecto, documentación técnica y dirección de obra, en los sectores público y privado. Especialista en metodología BIM y gestión de la información de proyectos, con formación en patología de la construcción: diagnóstico y terapéutica (FADU-Udelar).",
    photo: "/images/team/alejandro-beltrame-v2.jpg",
  },
];
