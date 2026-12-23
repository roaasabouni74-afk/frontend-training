import { useState } from 'react';
import './App.css';
import type { AppProps, AppState } from './types';

export default function App({ initialTitle = 'Bootcamp TS' }: AppProps) {
  const [state, setState] = useState<AppState>({
    title: initialTitle,
    count: 0,
  });

  return (
    <main>
      <h1>{state.title}</h1>
      <button
        type="button"
        onClick={() =>
          setState((prev) => ({ ...prev, count: prev.count + 1 }))
        }
      >
        العداد: {state.count}
      </button>
    </main>
  );
}