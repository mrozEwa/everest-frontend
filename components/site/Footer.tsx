import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Image
            src="/logo-transparent.webp"
            alt="Fundacja Everest"
            width={200}
            height={54}
            className="h-12 w-auto"
          />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
            Pomagamy dzieciom i ich rodzinom wejść na własny szczyt. Każde
            wsparcie — jednorazowe czy regularne — realnie zmienia czyjeś życie.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Nawigacja
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              ["Aktualności", "/aktualnosci"],
              ["Fundacja", "/fundacja"],
              ["Podopieczni", "/podopieczni"],
              ["Turnusy wytchnieniowe", "/turnusy-wytchnieniowe"],
              ["Polityka prywatności", "/polityka-prywatnosci"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Kontakt
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-brand-300" />
              <a href="mailto:ewa@fundacjaeverest.pl" className="hover:text-white">
                ewa@fundacjaeverest.pl
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="size-4 shrink-0 text-brand-300" />
              <span>ul. Wielka 67, 53-340 Wrocław</span>
            </li>
            <li className="flex items-center gap-2">
              {/* lucide-react 1.x has no brand icons */}
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 fill-brand-300">
                <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" />
              </svg>
              <a
                href="https://www.facebook.com/profile.php?id=61580904391521"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-white/50 sm:flex-row sm:px-6 lg:px-8">
          <p>© {2026} Fundacja Everest. Wszelkie prawa zastrzeżone.</p>
          <p>KRS 0000443682 · NIP 8943043429</p>
          <p>Projekt i wykonanie: Robert Żuk</p>
        </div>
      </div>
    </footer>
  );
}
