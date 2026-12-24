import { useCallback, useEffect, useState } from 'react';

const isBrowser = () => typeof window !== 'undefined';

const useLocalStorage = <T>(
  key: string,
  initial: T,
): [T, (value: T | ((prev: T) => T)) => void] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (!isBrowser()) return initial;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return initial;
      return JSON.parse(raw) as T;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    if (!isBrowser()) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // تجاهل خطأ تعطل التخزين أو امتلائه
    }
  }, [key, storedValue]);

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStoredValue((prev) => (typeof value === 'function' ? (value as (p: T) => T)(prev) : value));
  }, []);

  return [storedValue, setValue];
};

export default useLocalStorage;
