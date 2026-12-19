"use client";

import type { ReactNode } from "react";
import { ThemeProvider as NextThemeProvider } from "next-themes";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider
      attribute={["class", "data-theme"]}
      defaultTheme="dark"
      enableSystem={false}
      storageKey="1manuelcdev-theme"
    >
      {children}
    </NextThemeProvider>
  );
}
