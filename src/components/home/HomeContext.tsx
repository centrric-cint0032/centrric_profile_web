/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { useHomeState } from './useHomeState';
import type { HomeVals } from './useHomeState';

const HomeContext = createContext<HomeVals | null>(null);

export function HomeProvider({ children }: { children: ReactNode }) {
  const vals = useHomeState();
  return <HomeContext.Provider value={vals}>{children}</HomeContext.Provider>;
}

export function useHome(): HomeVals {
  const ctx = useContext(HomeContext);
  if (!ctx) throw new Error('useHome must be used inside HomeProvider');
  return ctx;
}
