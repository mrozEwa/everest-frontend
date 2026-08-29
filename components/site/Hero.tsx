import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeartHandshake, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end justify-center overflow-hidden">
      {/* Tło */}
      <div
        className="absolute inset-0 bg-cover bg-[center_top_14%]"
        style={{
          backgroundImage: "url(/header.webp)",
          // Ten sam klimat co wcześniej (ciepły sepia + rozjaśnienie), lżejszy.
          filter: "brightness(1.12) sepia(25%)",
        }}
        aria-hidden
      />
      {/* Lekkie, jednolite przyciemnienie (kontrast dla navbara) */}
      <div className="absolute inset-0 bg-black/15" aria-hidden />
      {/* Miękka poświata skupiona pod treścią — czytelność bez ciemnego pasma */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_65%_75%_at_50%_100%,rgba(0,0,0,0.55),transparent_72%)]"
        aria-hidden
      />

      {/* Ukryty nagłówek dla SEO i czytników ekranu */}
      <h1 className="sr-only">
        Fundacja Everest — pomagamy dzieciom i ich rodzinom wejść na własny szczyt
      </h1>

      <div className="relative z-10 mx-auto max-w-4xl px-4 pb-24 text-center text-white sm:pb-32">
        <p className="mx-auto max-w-2xl text-lg font-semibold text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.9),0_4px_20px_rgba(0,0,0,0.7)] sm:text-xl">
          Wspieramy dzieci i ich rodziny w codziennej walce. Twoje wsparcie —
          jednorazowe albo co miesiąc — daje im siłę, by iść dalej.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild variant="accent" size="lg">
            <Link href="/#wesprzyj">
              <HeartHandshake className="size-5" />
              Wesprzyj teraz
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/fundacja">
              Poznaj fundację
              <ArrowRight className="size-5" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Delikatne przejście do sekcji poniżej */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" aria-hidden />
    </section>
  );
}
