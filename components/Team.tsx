import Image from "next/image";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { team } from "@/data/team";

const linkClasses =
  "flex items-center gap-3 rounded transition-colors hover:text-copper-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-petrol-400";

export default function Team() {
  return (
    <section id="equipo" className="bg-white py-24 md:py-32">
      <Container>
        <SectionTitle eyebrow="Equipo" title="Quién está detrás de cada proyecto" />

        <div className="mt-14 flex flex-wrap gap-6">
          {team.map((member) => (
            <Reveal key={member.name} className="w-full max-w-sm">
              <article className="h-full rounded-2xl border border-graphite-200 bg-graphite-50 p-7">
                <Image
                  src={member.photo}
                  alt={`Retrato de ${member.name}`}
                  width={272}
                  height={272}
                  quality={95}
                  className="aspect-square w-full rounded-xl object-cover"
                />
                <h3 className="mt-6 font-display text-xl font-semibold text-graphite-900">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-copper-500">{member.role}</p>

                <ul className="mt-5 flex flex-col gap-3 border-t border-graphite-200 pt-5 text-sm text-graphite-600">
                  <li>
                    <a href={`tel:${member.phone.replace(/\s/g, "")}`} className={linkClasses}>
                      <Phone className="h-4 w-4 shrink-0 text-petrol-700" aria-hidden="true" />
                      {member.phone}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${member.email}`} className={linkClasses}>
                      <Mail className="h-4 w-4 shrink-0 text-petrol-700" aria-hidden="true" />
                      <span className="min-w-0 break-all">{member.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClasses}
                    >
                      <Linkedin className="h-4 w-4 shrink-0 text-petrol-700" aria-hidden="true" />
                      LinkedIn
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-petrol-700" aria-hidden="true" />
                    {member.location}
                  </li>
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
