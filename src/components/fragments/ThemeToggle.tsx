"use client";

import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";
import { ThemeSwitch } from "@/components/arc/theme-switch/theme-switch";

type TransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion() ?? false;
  const theme = resolvedTheme === "light" ? "light" : "dark";

  function changeTheme(next: "light" | "dark") {
    const viewTransitionDocument = document as TransitionDocument;
    if (!reduceMotion && viewTransitionDocument.startViewTransition) {
      viewTransitionDocument.startViewTransition(() => flushSync(() => setTheme(next)));
      return;
    }

    setTheme(next);
  }

  return (
    <ThemeSwitch
      theme={theme}
      variant="rise"
      iconOnly
      label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
      onThemeChange={changeTheme}
    />
  );
}
