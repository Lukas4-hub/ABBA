import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Política de privacidad y tratamiento de datos de ${siteConfig.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white py-24">
      <Container className="max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-petrol-700 hover:text-copper-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Volver al inicio
        </Link>

        <h1 className="mt-8 font-display text-3xl font-semibold text-graphite-900 md:text-4xl">
          Política de privacidad
        </h1>

        <div className="prose mt-8 flex flex-col gap-5 text-graphite-700">
          <p>
            En {siteConfig.name} valoramos tu privacidad. Los datos
            proporcionados a través del formulario de contacto ({" "}
            {siteConfig.email}) se utilizan exclusivamente para responder a tu
            consulta y no son compartidos con terceros sin tu consentimiento.
          </p>
          <p>
            Podés solicitar la eliminación o actualización de tus datos en
            cualquier momento escribiendo a {siteConfig.email}.
          </p>
          <p className="text-sm text-graphite-500">
            Este texto es un contenido de ejemplo. EDITAR con la política de
            privacidad definitiva de la empresa.
          </p>
        </div>
      </Container>
    </main>
  );
}
