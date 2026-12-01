interface PlaceholderPageProps {
  title: string;
  description?: string;
}

export default function PlaceholderPage({ title, description = 'یہ صفحہ ابھی تیار ہو رہا ہے۔' }: PlaceholderPageProps) {
  return (
    <section className="flex min-h-[420px] items-center justify-center rounded-xl border border-border bg-surface px-xl py-3xl text-center text-primary shadow-sm" aria-labelledby="placeholder-title">
      <div className="max-w-xl">
        <p className="mb-3 text-sm opacity-70">بیٹھک</p>
        <h1 id="placeholder-title" className="font-nastaliq text-3xl leading-relaxed">
          {title}
        </h1>
        <p className="mt-4 font-nastaliq text-lg leading-loose">
          {description}
        </p>
      </div>
    </section>
  );
}
