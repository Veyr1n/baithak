type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function getBrowserStorage(): StorageLike | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function isStorageAvailable() {
  return getBrowserStorage() !== null;
}

export function readStorage<T>(key: string, fallback: T): T {
  const storage = getBrowserStorage();

  if (!storage) {
    return fallback;
  }

  try {
    const storedValue = storage.getItem(key);

    if (storedValue === null) {
      return fallback;
    }

    return JSON.parse(storedValue) as T;
  } catch {
    try {
      storage.removeItem(key);
    } catch {
      // Browser storage can be unavailable even after it was obtained.
    }

    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): boolean {
  const storage = getBrowserStorage();

  if (!storage) {
    return false;
  }

  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key: string): boolean {
  const storage = getBrowserStorage();

  if (!storage) {
    return false;
  }

  try {
    storage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function initializeStorage<T>(
  key: string,
  defaultValue: T,
  isValid: (value: unknown) => boolean = () => true,
): T {
  const storage = getBrowserStorage();

  if (!storage) {
    return defaultValue;
  }

  try {
    const storedValue = storage.getItem(key);

    if (storedValue === null) {
      writeStorage(key, defaultValue);
      return defaultValue;
    }

    const parsedValue: unknown = JSON.parse(storedValue);

    if (isValid(parsedValue)) {
      return parsedValue as T;
    }

    writeStorage(key, defaultValue);
    return defaultValue;
  } catch {
    removeStorage(key);
    return defaultValue;
  }
}

export const storageService = {
  isAvailable: isStorageAvailable,
  read: readStorage,
  write: writeStorage,
  remove: removeStorage,
  initialize: initializeStorage,
};
