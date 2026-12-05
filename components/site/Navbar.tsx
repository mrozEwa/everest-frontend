"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Footprints, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/theme/ThemeToggle";

const links = [
  { label: "Strona główna", href: "/" },
  { label: "Aktualności", href: "/aktualnosci" },
  { label: "Fundacja", href: "/fundacja" },
  { label: "Podopieczni", href: "/podopieczni" },
  { label: "Turnusy wytchnieniowe", href: "/turnusy-wytchnieniowe" },
  { label: "Kontakt", href: "/kontakt" },
];

const biegi = [
  { label: "Bieg Firmowy", href: "https://biegfirmowy.pl" },
  { label: "Raport z działań 2025", href: "/raport-bieg-firmowy-2025.pdf" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [biegOpen, setBiegOpen] = useState(false);
  const pathname = usePathname();
  const onHero = pathname === "/";
  const biegRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Zamykanie rozwijanego menu Bieg Firmowy po kliknięciu poza nim lub klawiszem Esc.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (biegRef.current && !biegRef.current.contains(e.target as Node)) {
        setBiegOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setBiegOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const solid = scrolled || !onHero || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "bg-brand-900/95 backdrop-blur shadow-lg"
          : "bg-gradient-to-b from-black/50 to-transparent"
      )}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/logo-transparent.webp"
            alt="Fundacja Everest"
            width={240}
            height={64}
            priority
            className="h-16 w-auto"
          />
        </Link>

        <div className="hidden items-center gap-1 xl:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium uppercase tracking-wide text-white/90 transition-colors hover:bg-white/10 hover:text-white",
                pathname === l.href && "text-white bg-white/10"
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Bieg Firmowy — rozwijane menu (desktop) */}
          <div ref={biegRef} className="relative hidden xl:block">
            <button
              type="button"
              onClick={() => setBiegOpen((v) => !v)}
              aria-expanded={biegOpen}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-600 px-4 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-500"
            >
              <Footprints className="size-4" />
              Bieg Firmowy
              <ChevronDown
                className={cn("size-4 transition-transform", biegOpen && "rotate-180")}
              />
            </button>
            {biegOpen && (
              <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl bg-white dark:bg-slate-900 py-1 shadow-xl ring-1 ring-black/5">
                {biegi.map((b) => (
                  <a
                    key={b.href}
                    href={b.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setBiegOpen(false)}
                    className="block px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-slate-800 hover:text-brand-700"
                  >
                    {b.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10 xl:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {/* Menu mobilne */}
      <div
        className={cn(
          "overflow-hidden bg-brand-900/98 backdrop-blur xl:hidden transition-[max-height] duration-300",
          open ? "max-h-[36rem]" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-1 px-4 pb-6 pt-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium uppercase tracking-wide text-white/90 hover:bg-white/10"
            >
              {l.label}
            </Link>
          ))}
          <div className="my-2 border-t border-white/10" />
          {biegi.map((b) => (
            <a
              key={b.href}
              href={b.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium uppercase tracking-wide text-white/90 hover:bg-white/10"
            >
              <Footprints className="size-4" />
              {b.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
