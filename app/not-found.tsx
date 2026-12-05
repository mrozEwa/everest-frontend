import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Nie znaleziono strony"
        subtitle="Strona, której szukasz, nie istnieje lub została przeniesiona."
      />
      <section className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-16 sm:flex-row sm:px-6 lg:px-8">
        <Button asChild>
          <Link href="/">Strona główna</Link>
        </Button>
        <Button asChild variant="accent">
          <Link href="/#wesprzyj">
            <HeartHandshake className="size-5" />
            Wesprzyj
          </Link>
        </Button>
      </section>
    </>
  );
}
