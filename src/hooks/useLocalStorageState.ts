import { useCallback, useEffect, useState } from 'react';

export function useLocalStorageState<T>(
  key: string,
  initialValue: T,
  validate?: (raw: unknown) => T | null
) {
  const [state, setState] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return initialValue;
      const parsed: unknown = JSON.parse(raw);
      if (validate) {
        return validate(parsed) ?? initialValue;
      }
      return parsed as T;
    } catch {
      return initialValue;
    }
  });

  const [storageError, setStorageError] = useState<string | null>(null);

  const updateState = useCallback(
    (updater: T | ((prev: T) => T)) => {
      setState((prev) => {
        const next = typeof updater === 'function' ? (updater as (p: T) => T)(prev) : updater;
        try {
          window.localStorage.setItem(key, JSON.stringify(next));
          setStorageError(null);
        } catch {
          setStorageError('ذخیره‌سازی در LocalStorage با محدودیت مواجه شد.');
        }
        return next;
      });
    },
    [key]
  );

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== key) return;
      if (!event.newValue) {
        setState(initialValue);
        return;
      }
      try {
        const parsed: unknown = JSON.parse(event.newValue);
        if (validate) {
          const valid = validate(parsed);
          if (valid) setState(valid);
        } else {
          setState(parsed as T);
        }
      } catch {
        // Ignore malformed external updates
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, initialValue, validate]);

  return [state, updateState, storageError] as const;
}
