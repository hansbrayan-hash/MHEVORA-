import { useEffect, useState } from 'react';
import { fetchLibrary, isLibraryConfigured, type LibraryDocument, type LibraryFilter } from '@/services/libraryService';

export type LibraryState =
  | { status: 'unconfigured' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; documents: LibraryDocument[] };

export function useLibrary(filter: LibraryFilter): LibraryState {
  const key = JSON.stringify(filter);
  const [state, setState] = useState<LibraryState>(isLibraryConfigured() ? { status: 'loading' } : { status: 'unconfigured' });
  useEffect(() => {
    if (!isLibraryConfigured()) return;
    const ctrl = new AbortController();
    setState({ status: 'loading' });
    fetchLibrary(JSON.parse(key) as LibraryFilter, ctrl.signal)
      .then((documents) => setState({ status: 'ready', documents }))
      .catch(() => !ctrl.signal.aborted && setState({ status: 'error', message: 'Bibliothèque injoignable pour le moment (connexion internet ?).' }));
    return () => ctrl.abort();
  }, [key]);
  return state;
}
