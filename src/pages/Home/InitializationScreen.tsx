import { DecorativePattern } from '@/components/shared/DecorativePattern';

export default function InitializationScreen() {
  return (
    <section className="relative flex min-h-[520px] items-center justify-center overflow-hidden rounded-xl border border-border bg-surface px-xl py-3xl text-center shadow-sm" aria-labelledby="baithak-title">
      <DecorativePattern variant="corner-ornament" className="absolute -end-4 -top-4 h-40 w-40 opacity-40" />
      <DecorativePattern variant="chai-cup" className="absolute bottom-lg start-lg h-24 w-28 opacity-80" />
      <div className="relative max-w-xl">
        <h1
          id="baithak-title"
          className="font-urdu text-display font-semibold text-brand-brown"
        >
          ہماری بیٹھک سج رہی ہے
        </h1>
        <p className="mt-xl font-naskh text-body-large leading-loose text-secondary">
          چائے تیار ہے، بس باتیں شروع ہونے والی ہیں۔
        </p>
      </div>
    </section>
  );
}
