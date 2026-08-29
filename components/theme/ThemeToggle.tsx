"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Włącz tryb jasny" : "Włącz tryb ciemny"}
      className={cn(
        "grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10",
        className
      )}
    >
      {/* Do czasu montażu pokazujemy neutralnie księżyc, by uniknąć niezgodności hydratacji */}
      {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  );
}
