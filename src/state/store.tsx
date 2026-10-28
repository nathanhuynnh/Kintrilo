import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { initialState } from '../domain/training';
import { State } from '../domain/types';
import { persistence } from '../storage/persistence';

type Store = { state: State; update: (change: (state: State) => State) => void; error: string | null; ready: boolean; retry: () => void };
const Context = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(initialState);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const current = useRef(state);
  const load = () => {
    try {
      const raw = persistence.read();
      if (raw) {
        const parsed: State = JSON.parse(raw);
        if (parsed.version !== 1 || !Array.isArray(parsed.history) || !Array.isArray(parsed.routines) || !Array.isArray(parsed.inventory)) throw new Error('Invalid local data');
        current.current = parsed;
        setState(parsed);
      }
      setError(null);
      setReady(true);
    } catch { setError('Your saved data could not be opened. Retry to avoid overwriting it.'); }
  };
  useEffect(() => { load(); }, []);
  const save = () => {
    try { persistence.write(JSON.stringify(current.current)); setError(null); }
    catch { setError('Changes are in memory but could not be saved. Keep the app open and retry.'); }
  };
  useEffect(() => {
    const subscription = AppState.addEventListener('change', status => { if (status !== 'active' && ready) save(); });
    return () => subscription.remove();
  }, [ready]);
  const update = (change: (value: State) => State) => {
    if (!ready) return;
    current.current = change(current.current);
    setState(current.current);
    save();
  };
  return <Context.Provider value={{ state, update, error, ready, retry: ready ? save : load }}>{children}</Context.Provider>;
}
export function useStore() {
  const value = useContext(Context);
  if (!value) throw new Error('StoreProvider is missing');
  return value;
}
