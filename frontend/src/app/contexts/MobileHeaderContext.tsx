'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

type MobileHeaderContextValue = {
  action: ReactNode;
  setAction: (node: ReactNode) => void;
};

const MobileHeaderContext = createContext<MobileHeaderContextValue | null>(null);

/**
 * A slot in the mobile top bar that the current page can fill.
 *
 * The bar belongs to the layout and the control belongs to the page — e.g. a
 * page whose side panel collapses into a drawer on a narrow screen needs a
 * button up there to open it. Rather than teach the shell about every page,
 * the page hands it a node.
 */
export function MobileHeaderProvider({ children }: { children: ReactNode }) {
  const [action, setAction] = useState<ReactNode>(null);
  const value = useMemo(() => ({ action, setAction }), [action]);
  return <MobileHeaderContext.Provider value={value}>{children}</MobileHeaderContext.Provider>;
}

export function useMobileHeaderSlot() {
  return useContext(MobileHeaderContext)?.action ?? null;
}

/**
 * Put a control in the bar for as long as this component is mounted.
 *
 * `node` is read on every change, so build it from primitives — a node rebuilt
 * on every render would set state on every render.
 */
export function useMobileHeaderAction(node: ReactNode) {
  const context = useContext(MobileHeaderContext);
  const setAction = context?.setAction;

  useEffect(() => {
    if (!setAction) return;
    setAction(node);
    return () => setAction(null);
  }, [setAction, node]);
}
