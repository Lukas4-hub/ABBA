export interface TeamMember {
  name: string;
  role: string;
  photo: string;
  email: string;
  phone: string;
  linkedin: string;
  location: string;
}

// EDITAR AQUÍ: integrantes del equipo. Las fotos están en /public/images/team.
export const team: TeamMember[] = [
  {
    name: "Alejandro Beltrame",
    role: "Arquitecto · BIM Management",
    photo: "/images/team/alejandro-beltrame.jpg",
    email: "alejandrobeltrame@gmail.com",
    phone: "+598 98 276 781",
    linkedin: "https://www.linkedin.com/in/alejandrobeltrame-arquitecto-bim-management",
    location: "Montevideo, Uruguay",
  },
];
