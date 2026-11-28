'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface SidebarContextType {
  isOpen: boolean;
  isMobile: boolean;
  hasMounted: boolean;
  toggle: () => void;
  close: () => void;
  open: () => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      // xl, not lg. Between the two the sidebar's 240px are worth more to the
      // page than the sidebar is, and the menu is one tap away in the bar on top.
      // Keep in step with the xl: classes in sidebar.tsx and layout.tsx — out
      // of step, the page gets both the bar and the sidebar, or neither.
      const mobile = window.innerWidth < 1280;
      setIsMobile(mobile);
      // On desktop, sidebar is always visible
      if (!mobile) {
        setIsOpen(false);
      }
    };

    checkMobile();
    setHasMounted(true);
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggle = () => setIsOpen(prev => !prev);
  const close = () => setIsOpen(false);
  const open = () => setIsOpen(true);

  return (
    <SidebarContext.Provider value={{ isOpen, isMobile, hasMounted, toggle, close, open }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
}
