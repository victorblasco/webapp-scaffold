'use client';

import Sidebar, { MobileHeader } from './sidebar'
import { Toaster } from 'components/ui/Toaster';
import { MobileHeaderProvider } from '../contexts/MobileHeaderContext';
import "../globals.css";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MobileHeaderProvider>
    <div className="flex min-h-screen bg-base-50 dark:bg-base-900 transition-colors">
      <MobileHeader />
      <Sidebar />
      {/* xl: ml-60 for the sidebar. Below it the bar on top takes its place, so
          the page keeps pt-20 to clear it (h-14 = 56px + padding) — including
          between lg and xl, where it has desktop side padding but no sidebar. */}
      {/* min-w-0: without it this flex item takes its automatic minimum size from
          its content, so a wide table grows the whole page instead of scrolling
          inside its own overflow container. */}
      {/* A shade under the base-900 shell behind it, with the cards lifted
          off it. Translucent rather than an arbitrary hex, so it stays on the
          palette's ladder. */}
      <main className="flex-1 min-w-0 p-4 pt-20 lg:p-8 lg:pt-20 xl:pt-8 xl:ml-60 bg-white dark:bg-base-950/30 transition-colors">
        {children}
      </main>
      <Toaster />
    </div>
    </MobileHeaderProvider>
  );
}
