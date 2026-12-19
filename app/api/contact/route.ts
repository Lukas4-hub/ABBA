import { NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
  acceptsPolicy: boolean;
}

// Esta API simula el envío del formulario de contacto (solo registra en el log del servidor).
// Para conectarla a un proveedor real, reemplazar el bloque "// TODO" por una de estas opciones:
//   - Formspree: hacer POST a https://formspree.io/f/{form_id} con el mismo payload.
//   - Resend: usar el SDK de Resend (`resend.emails.send`) para enviar el mensaje por correo.
//   - EmailJS: enviar desde el cliente con `emailjs.send(...)` o llamar a su API REST.
//   - API propia: integrar con el backend/CRM de la empresa.
export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo de solicitud inválido." }, { status: 400 });
  }

  const { name, email, message, acceptsPolicy } = payload;

  if (!name?.trim() || !email?.trim() || !message?.trim() || !acceptsPolicy) {
    return NextResponse.json(
      { error: "Faltan campos obligatorios." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "El correo electrónico no es válido." },
      { status: 400 }
    );
  }

  // TODO: reemplazar por el envío real (Formspree / Resend / EmailJS / API propia).
  console.log("[contact] Nueva consulta recibida:", {
    ...payload,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true }, { status: 200 });
}
