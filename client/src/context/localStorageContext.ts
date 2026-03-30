import { useEffect, useState } from "react";

type Props<T> = {
  key: string;
  InitialValue: T;
};

function UseLocalStorageContext<T>({ key, InitialValue }: Props<T>): [T, (value: T | ((prev: T) => T)) => void] {
  const [localState, setLocalState] = useState<T>(() => {
    const localStore = localStorage.getItem(key);
    return localStore !== null ? JSON.parse(localStore) : InitialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(localState));
  }, [key, localState]);

  return [localState, setLocalState];
}

export default UseLocalStorageContext;
