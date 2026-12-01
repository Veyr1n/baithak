import { Check } from 'lucide-react';

import { CHARACTER_DEFINITIONS } from '@/data/characters';
import { Avatar } from '@/components/ui/Avatar';
import { cn } from '@/utils/cn';

export function CharacterSelector({ value, onChange }: { value: string; onChange: (characterId: string) => void }) {
  return (
    <div className="grid gap-md sm:grid-cols-2" role="radiogroup" aria-label="اپنی پہچان چنیں">
      {CHARACTER_DEFINITIONS.map((character) => {
        const selected = character.id === value;
        return <button key={character.id} type="button" role="radio" aria-checked={selected} className={cn('focus-ring relative flex min-h-28 items-center gap-md rounded-lg border p-md text-start transition-colors', selected ? 'border-action-secondary bg-status-subtle-warning shadow-sm' : 'border-border bg-surface hover:border-action-secondary hover:bg-background-muted')} onClick={() => onChange(character.id)}><Avatar src={character.avatarReference} character={character.name} alt={character.name} size="lg" /><span className="min-w-0 flex-1"><span className="block font-urdu text-title-large font-semibold text-primary">{character.name}</span><span className="mt-xs block font-naskh text-body-small text-secondary">{character.description}</span></span>{selected && <span className="absolute end-md top-md flex h-7 w-7 items-center justify-center rounded-full bg-action-secondary text-on-secondary"><Check aria-hidden="true" className="h-4 w-4" /></span>}</button>;
      })}
    </div>
  );
}
