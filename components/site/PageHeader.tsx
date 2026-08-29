export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="border-b border-brand-100 dark:border-slate-800 bg-brand-50 dark:bg-slate-800 pb-14 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold text-brand-900 dark:text-slate-100 sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
