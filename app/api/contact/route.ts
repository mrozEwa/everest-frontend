import { NextResponse } from "next/server";
import { isEmailConfigured, sendContactEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: {
    name?: string;
    email?: string;
    message?: string;
    company?: string; // honeypot — powinno być puste
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe dane." }, { status: 400 });
  }

  // Anti-spam: jeśli honeypot wypełniony, udajemy sukces i nic nie wysyłamy.
  if (body.company) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim().slice(0, 120);
  const email = (body.email ?? "").trim().slice(0, 160);
  const message = (body.message ?? "").trim().slice(0, 5000);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !emailOk || message.length < 3) {
    return NextResponse.json(
      { error: "Uzupełnij poprawnie imię, e-mail i wiadomość." },
      { status: 400 }
    );
  }

  if (!isEmailConfigured()) {
    return NextResponse.json(
      { error: "Wysyłka wiadomości nie jest skonfigurowana (brak RESEND_API_KEY)." },
      { status: 503 }
    );
  }

  try {
    await sendContactEmail({ name, email, message });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact email error:", err);
    return NextResponse.json(
      { error: "Nie udało się wysłać wiadomości. Spróbuj ponownie." },
      { status: 500 }
    );
  }
}
