import { Mail, MapPin, Phone, MessageCircle, Linkedin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

const contactInfo = [
  { icon: MapPin, label: siteConfig.location },
  { icon: Mail, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { icon: MessageCircle, label: `WhatsApp: ${siteConfig.whatsapp}`, href: siteConfig.whatsappLink },
  { icon: Linkedin, label: "LinkedIn", href: siteConfig.linkedin },
];

export default function Contact() {
  return (
    <section id="contacto" className="relative bg-graphite-50 py-24 md:py-32">
      <Container>
        <SectionTitle
          eyebrow="Contacto"
          title="Escribinos y coordinemos una consulta"
          description="Contactanos directamente por cualquiera de estos medios. Te respondemos a la brevedad."
        />

        <Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                const body = (
                  <div className="flex h-full items-center gap-4 rounded-xl border border-graphite-100 bg-white p-4 transition-colors hover:border-petrol-700">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-petrol-700/5 text-petrol-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 break-words text-sm font-medium text-graphite-700">{item.label}</span>
                  </div>
                );
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-petrol-400 rounded-xl"
                  >
                    {body}
                  </a>
                ) : (
                  <div key={item.label}>{body}</div>
                );
              })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
