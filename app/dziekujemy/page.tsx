import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { stripe } from "@/lib/stripe";
import { formatPLN } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Dziękujemy — Fundacja Everest" };

type SearchParams = Promise<{ session_id?: string }>;

export default async function ThanksPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { session_id } = await searchParams;

  let amount: number | null = null;
  let email: string | null = null;
  if (stripe && session_id) {
    try {
      const s = await stripe.checkout.sessions.retrieve(session_id);
      amount = s.amount_total;
      email = s.customer_details?.email ?? null;
    } catch {
      /* nieistotne dla widoku podziękowania */
    }
  }

  return (
    <section className="grid min-h-[100svh] place-items-center bg-gradient-to-br from-brand-50 to-white px-4 pt-20">
      <div className="w-full max-w-lg rounded-xl2 bg-white dark:bg-slate-900 p-10 text-center shadow-xl ring-1 ring-brand-100 dark:ring-slate-800">
        <CheckCircle2 className="mx-auto size-16 text-green-500" />
        <h1 className="mt-6 font-heading text-3xl font-bold text-brand-900 dark:text-slate-100">
          Dziękujemy z całego serca!
        </h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">
          {amount
            ? `Twoja wpłata ${formatPLN(amount)} została przyjęta. `
            : "Twoja wpłata została przyjęta. "}
          {email
            ? `Potwierdzenie wysłaliśmy na ${email}.`
            : "Potwierdzenie trafi na Twój e-mail."}
        </p>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Dzięki Tobie możemy realnie pomagać naszym podopiecznym.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">Wróć na stronę główną</Link>
        </Button>
      </div>
    </section>
  );
}
