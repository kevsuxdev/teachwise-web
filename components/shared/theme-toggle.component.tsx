"use client";

import { useTheme } from "next-themes";
import { MoonIcon } from "@/components/icons/moon.icon";
import { SunIcon } from "@/components/icons/sun.icon";
import { Button } from "@/components/ui/button.component";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="menu"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <MoonIcon className="size-5 shrink-0 dark:hidden" />
      <span className="dark:hidden">Dark mode</span>
      <SunIcon className="hidden size-5 shrink-0 dark:block" />
      <span className="hidden dark:inline">Light mode</span>
    </Button>
  );
}
