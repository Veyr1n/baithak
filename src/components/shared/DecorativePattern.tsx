import type { ImgHTMLAttributes } from 'react';

import { cn } from '@/utils/cn';

export type DecorativePatternVariant =
  | 'floral-border'
  | 'section-divider'
  | 'corner-ornament'
  | 'wave-divider'
  | 'chai-cup';

const patternSources: Record<DecorativePatternVariant, string> = {
  'floral-border': '/patterns/floral-border.svg',
  'section-divider': '/patterns/section-divider.svg',
  'corner-ornament': '/patterns/corner-ornament.svg',
  'wave-divider': '/patterns/wave-divider.svg',
  'chai-cup': '/patterns/chai-cup-placeholder.svg',
};

export interface DecorativePatternProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  variant: DecorativePatternVariant;
}

export function DecorativePattern({ variant, className, ...props }: DecorativePatternProps) {
  if (variant === 'corner-ornament') {
    return null;
  }

  return (
    <img
      src={patternSources[variant]}
      alt=""
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
      {...props}
    />
  );
}
