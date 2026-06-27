"use client";

import { ThemeProvider } from "next-themes";
import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ReactLenis root options={{ lerp: 0.08, duration: 1.1, smoothWheel: true }}>
        {children}
      </ReactLenis>
      <Toaster position="bottom-right" richColors closeButton />
    </ThemeProvider>
  );
}
