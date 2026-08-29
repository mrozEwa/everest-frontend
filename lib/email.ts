import { Resend } from "resend";
import { formatPLN } from "@/lib/utils";

const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

const FROM =
  process.env.RESEND_FROM ?? "Fundacja Everest <fundacja@everest.org.pl>";

const CONTACT_TO = process.env.CONTACT_TO ?? "ewa@fundacjaeverest.pl";

/** Czy Resend jest skonfigurowany (jest klucz API). */
export const isEmailConfigured = () => Boolean(resend);

/** Ucieczka znaków HTML — zabezpiecza treść maila przed wstrzyknięciem. */
function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

type ContactArgs = { name: string; email: string; message: string };

/** Wysyła wiadomość z formularza kontaktowego na adres fundacji. */
export async function sendContactEmail({ name, email, message }: ContactArgs) {
  if (!resend) throw new Error("EMAIL_NOT_CONFIGURED");

  await resend.emails.send({
    from: FROM,
    to: CONTACT_TO,
    replyTo: email,
    subject: `Nowa wiadomość ze strony — ${name}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#0f172a">
        <h2 style="color:#1e3a8a">Nowa wiadomość z formularza kontaktowego</h2>
        <p><strong>Imię:</strong> ${esc(name)}</p>
        <p><strong>E-mail:</strong> ${esc(email)}</p>
        <p><strong>Wiadomość:</strong></p>
        <p style="white-space:pre-wrap;background:#f1f5f9;padding:12px;border-radius:8px">${esc(
          message
        )}</p>
      </div>
    `,
  });
}

type ThankYouArgs = {
  email: string;
  amount: number; // w groszach
  protegeName: string | null;
  interval: "once" | "month";
};

export async function sendThankYouEmail({
  email,
  amount,
  protegeName,
  interval,
}: ThankYouArgs) {
  if (!resend) {
    console.warn("Resend nieskonfigurowany — pomijam wysyłkę e-maila.");
    return;
  }

  const kwota = formatPLN(amount);
  const cyklicznie = interval === "month" ? " miesięcznie" : "";
  const komu = protegeName ? ` z przeznaczeniem na: ${protegeName}` : "";

  await resend.emails.send({
    from: FROM,
    to: email,
    subject: "Dziękujemy za wsparcie Fundacji Everest 💙",
    html: `
      <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;color:#0f172a">
        <h1 style="color:#1e3a8a">Dziękujemy z całego serca!</h1>
        <p>Potwierdzamy otrzymanie wpłaty <strong>${kwota}${cyklicznie}</strong>${komu}.</p>
        <p>Dzięki Tobie możemy realnie pomagać naszym podopiecznym — każda złotówka
        trafia tam, gdzie jest najbardziej potrzebna.</p>
        <p style="margin-top:32px;color:#64748b;font-size:13px">
          Fundacja Everest · KRS 0000443682
        </p>
      </div>
    `,
  });
}
