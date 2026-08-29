import { NextResponse } from "next/server";
import { stripe, CURRENCY } from "@/lib/stripe";

const MIN_GROSZE = 500; // 5 zł
const MAX_GROSZE = 5_000_000; // 50 000 zł

export async function POST(req: Request) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Płatności nie są skonfigurowane (brak STRIPE_SECRET_KEY)." },
      { status: 503 }
    );
  }

  let body: {
    amount?: number;
    interval?: "once" | "month";
    protegeId?: string;
    protegeName?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe dane." }, { status: 400 });
  }

  const amount = Math.round(Number(body.amount));
  const interval = body.interval === "month" ? "month" : "once";
  // protegeId to sys.id wpisu Contentful (albo "general"). Nazwę przekazuje
  // klient z listy — do metadanych i nazwy produktu.
  const protegeId = (body.protegeId || "general").slice(0, 64);
  const protegeName = (body.protegeName || "").slice(0, 120);
  const isGeneral = protegeId === "general" || !protegeName;

  if (!Number.isFinite(amount) || amount < MIN_GROSZE || amount > MAX_GROSZE) {
    return NextResponse.json(
      { error: "Kwota musi mieścić się w zakresie 5–50 000 zł." },
      { status: 400 }
    );
  }

  const origin =
    req.headers.get("origin") ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000";

  const productName = isGeneral
    ? "Darowizna na Fundację Everest"
    : `Wsparcie: ${protegeName}`;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: interval === "month" ? "subscription" : "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: CURRENCY,
            unit_amount: amount,
            product_data: { name: productName },
            ...(interval === "month"
              ? { recurring: { interval: "month" as const } }
              : {}),
          },
        },
      ],
      // Atrybucja — trafia do webhooka i raportów Stripe.
      metadata: {
        protegeId: isGeneral ? "general" : protegeId,
        protegeName: isGeneral ? "" : protegeName,
        interval,
      },
      ...(interval === "month"
        ? { subscription_data: { metadata: { protegeId: isGeneral ? "general" : protegeId } } }
        : { payment_intent_data: { metadata: { protegeId: isGeneral ? "general" : protegeId } } }),
      submit_type: interval === "once" ? "donate" : undefined,
      billing_address_collection: "auto",
      success_url: `${origin}/dziekujemy?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/#wesprzyj`,
      locale: "pl",
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json(
      { error: "Nie udało się utworzyć płatności. Spróbuj ponownie." },
      { status: 500 }
    );
  }
}
