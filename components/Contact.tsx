"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Linkedin,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { allServiceNames } from "@/data/services";
import { siteConfig } from "@/data/site";

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  acceptsPolicy: boolean;
}

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  acceptsPolicy: false,
};

type Status = "idle" | "loading" | "success" | "error";

const contactInfo = [
  { icon: MapPin, label: siteConfig.location },
  { icon: Mail, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { icon: MessageCircle, label: `WhatsApp: ${siteConfig.whatsapp}`, href: siteConfig.whatsappLink },
  { icon: Linkedin, label: "LinkedIn", href: siteConfig.linkedin },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate(values: FormState) {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!values.name.trim()) nextErrors.name = "Ingresá tu nombre.";
    if (!values.email.trim()) {
      nextErrors.email = "Ingresá tu correo electrónico.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Ingresá un correo electrónico válido.";
    }
    if (!values.message.trim()) nextErrors.message = "Contanos brevemente tu consulta.";
    if (!values.acceptsPolicy) nextErrors.acceptsPolicy = "Debés aceptar la política de privacidad.";
    return nextErrors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Error en el envío");
      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  }

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  const inputClasses =
    "w-full rounded-lg border border-graphite-200 bg-white px-4 py-3 text-sm text-graphite-900 placeholder:text-graphite-400 transition-colors focus:border-petrol-700 focus:outline-none focus:ring-2 focus:ring-petrol-400/40";

  return (
    <section id="contacto" className="relative bg-graphite-50 py-24 md:py-32">
      <Container>
        <SectionTitle
          eyebrow="Contacto"
          title="Escribinos y coordinemos una consulta"
          description="Completá el formulario o contactanos directamente por los medios disponibles. Te respondemos a la brevedad."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="flex flex-col gap-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                const body = (
                  <div className="flex items-center gap-4 rounded-xl border border-graphite-100 bg-white p-4 transition-colors hover:border-petrol-700">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-petrol-700/5 text-petrol-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-graphite-700">{item.label}</span>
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

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-graphite-100 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-graphite-700">
                    Nombre *
                  </label>
                  <input
                    id="name"
                    type="text"
                    className={inputClasses}
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-graphite-700">
                    Empresa
                  </label>
                  <input
                    id="company"
                    type="text"
                    className={inputClasses}
                    value={form.company}
                    onChange={(e) => updateField("company", e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-graphite-700">
                    Correo electrónico *
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={inputClasses}
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-graphite-700">
                    Teléfono
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className={inputClasses}
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-graphite-700">
                    Servicio de interés
                  </label>
                  <select
                    id="service"
                    className={inputClasses}
                    value={form.service}
                    onChange={(e) => updateField("service", e.target.value)}
                  >
                    <option value="">Seleccioná un servicio</option>
                    {allServiceNames.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-graphite-700">
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className={`${inputClasses} resize-none`}
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="flex items-start gap-3 text-sm text-graphite-600">
                    <input
                      type="checkbox"
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-graphite-300 text-petrol-700 focus:ring-petrol-400"
                      checked={form.acceptsPolicy}
                      onChange={(e) => updateField("acceptsPolicy", e.target.checked)}
                      aria-invalid={!!errors.acceptsPolicy}
                    />
                    Acepto la política de privacidad y el tratamiento de mis datos de contacto.
                  </label>
                  {errors.acceptsPolicy && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.acceptsPolicy}</p>
                  )}
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileTap={{ scale: 0.98 }}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-copper-500 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-600 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                Enviar mensaje
              </motion.button>

              {status === "success" && (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-petrol-700" role="status">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Tu mensaje fue enviado correctamente. Te responderemos a la brevedad.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-red-600" role="alert">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  Ocurrió un error al enviar el mensaje. Intentá nuevamente o escribinos por WhatsApp.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
