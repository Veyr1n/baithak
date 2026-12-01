interface CharacterCounterProps {
  value: string;
  max: number;
}

export function CharacterCounter({ value, max }: CharacterCounterProps) {
  const isOverLimit = value.length > max;

  return (
    <span className={isOverLimit ? 'text-status-error' : 'text-subtle'} aria-live="polite" dir="ltr">
      {value.length}/{max}
    </span>
  );
}
