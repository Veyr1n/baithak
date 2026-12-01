import { useContext } from 'react';

import { BaithakContext } from '@/context/baithak-context';

export function useBaithak() {
  const context = useContext(BaithakContext);

  if (!context) {
    throw new Error('useBaithak must be used inside BaithakProvider.');
  }

  return context;
}
