import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { sendThankYouEmail } from "@/lib/email";

// Stripe wymaga surowego body do weryfikacji podpisu.
export const runtime = "nodejs";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json(
      { error: "Webhook nieskonfigurowany." },
      { status: 503 }
    );
  }

  const sig = req.headers.get("stripe-signature");
  const payload = await req.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(payload, sig ?? "", secret);
  } catch (err) {
    console.error("Nieprawidłowy podpis webhooka:", err);
    return NextResponse.json({ error: "Nieprawidłowy podpis." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const email = session.customer_details?.email ?? null;
    const amount = session.amount_total ?? 0;
    const protegeName =
      (session.metadata?.protegeName as string | undefined) ?? null;
    const interval =
      (session.metadata?.interval as string | undefined) === "month"
        ? "month"
        : "once";

    // Źródło prawdy o wpłacie — tu wysyłamy podziękowanie.
    if (email) {
      try {
        await sendThankYouEmail({ email, amount, protegeName, interval });
      } catch (err) {
        console.error("Błąd wysyłki e-maila:", err);
      }
    }
    // TODO (etap „licznik"): zapisać wpłatę / zaktualizować sumę per podopieczny.
  }

  return NextResponse.json({ received: true });
}
