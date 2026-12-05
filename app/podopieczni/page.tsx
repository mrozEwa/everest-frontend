import PageHeader from "@/components/site/PageHeader";
import ProtegeCard from "@/components/site/ProtegeCard";
import { getProteges } from "@/lib/contentful";

export const revalidate = 60;
export const metadata = { title: "Podopieczni — Fundacja Everest" };

export default async function PodopieczniPage() {
  const proteges = await getProteges();

  return (
    <>
      <PageHeader
        title="Nasi podopieczni"
        subtitle={`Poznaj osoby, którym pomagamy. Obecnie wspieramy ${proteges.length} podopiecznych.`}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {proteges.map((p) => (
            <ProtegeCard key={p.id} p={p} />
          ))}
        </div>
      </section>
    </>
  );
}
