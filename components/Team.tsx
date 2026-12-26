import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { team } from "@/data/team";

export default function Team() {
  return (
    <section id="equipo" className="bg-white py-24 md:py-32">
      <Container>
        <SectionTitle eyebrow="Equipo" title="Quién está detrás de cada proyecto" />

        <div className="mt-14 flex flex-col gap-16">
          {team.map((member) => (
            <Reveal key={member.name}>
              <article className="grid items-center gap-8 md:grid-cols-[320px_1fr] md:gap-12">
                <Image
                  src={member.photo}
                  alt={`Retrato de ${member.name}`}
                  width={640}
                  height={655}
                  quality={95}
                  sizes="(min-width: 768px) 320px, 100vw"
                  className="aspect-square w-full max-w-sm  object-cover"
                />
                <div className="max-w-2xl">
                  <h3 className="font-display text-2xl font-semibold text-graphite-900 md:text-3xl">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-copper-500">{member.role}</p>
                  <ul className="mt-5 flex flex-col gap-2 border-l-2 border-copper-500 pl-4 text-sm text-graphite-700">
                    {member.education.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-5 text-base leading-relaxed text-graphite-600">
                    {member.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
