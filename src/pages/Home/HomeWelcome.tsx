import { Card } from '@/components/ui/Card';
import { DecorativePattern } from '@/components/shared/DecorativePattern';

export function HomeWelcome() {
  return (
    <Card variant="highlighted" className="relative overflow-hidden bg-background-muted">
      <DecorativePattern variant="corner-ornament" className="absolute -end-4 -top-4 h-28 w-28 opacity-40" />
      <div className="relative flex items-center justify-between gap-lg px-xl py-lg sm:px-2xl">
        <div className="min-w-0">
          <h1 className="font-urdu text-heading-2 font-semibold text-primary sm:text-heading-1">آج بیٹھک میں کیا چل رہا ہے؟</h1>
          <p className="mt-sm font-naskh text-body-large text-secondary">چائے حاضر ہے، اب بات شروع کریں!</p>
          <p className="mt-xs font-naskh text-body-small text-subtle">محلے سے دفتر تک، ہر بات یہاں ملے گی۔</p>
        </div>
        <DecorativePattern variant="chai-cup" className="h-20 w-24 shrink-0 object-contain sm:h-28 sm:w-32" />
      </div>
    </Card>
  );
}
