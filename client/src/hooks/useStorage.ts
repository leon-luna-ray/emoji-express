import { useState, useEffect, type Dispatch, type SetStateAction } from 'react';

type StorageState<T> = [T, Dispatch<SetStateAction<T>>];

export function useLocalStorage<T>(key: string, defaultValue: T | (() => T)): StorageState<T> {
  return useStorage(key, defaultValue, window.localStorage);
}

export function useSessionStorage<T>(key: string, defaultValue: T | (() => T)): StorageState<T> {
  return useStorage(key, defaultValue, window.sessionStorage);
}

function useStorage<T>(
  key: string,
  defaultValue: T | (() => T),
  storageObject: Storage
): StorageState<T> {
  const [value, setValue] = useState<T>(() => {
    const jsonValue = storageObject.getItem(key);
    if (jsonValue != null) return JSON.parse(jsonValue);

    return defaultValue instanceof Function ? defaultValue() : defaultValue;
  });

  useEffect(() => {
    storageObject.setItem(key, JSON.stringify(value));
  }, [key, value, storageObject]);

  return [value, setValue];
}
