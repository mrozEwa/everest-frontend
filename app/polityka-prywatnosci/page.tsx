import PageHeader from "@/components/site/PageHeader";
import RichText from "@/components/RichText";
import { getPolityka } from "@/lib/contentful";

export const revalidate = 60;
export const metadata = { title: "Polityka prywatności — Fundacja Everest" };

export default async function PolitykaPage() {
  const polityka = await getPolityka();

  return (
    <>
      <PageHeader title={polityka?.title || "Polityka prywatności"} />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <RichText document={polityka?.body} />
      </section>
    </>
  );
}
