"use client";

import { useTheme } from "next-themes";
import GenericIcon from "@/components/ui/GenericIcon";

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();

  if (typeof window === "undefined") return null;

  const current = theme === "system" ? systemTheme : theme;
  const isDark = current === "dark";

  return (
    <button
      className="btn inline-flex items-center justify-center"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      type="button"
    >
      <GenericIcon
        name={isDark ? "moon" : "sun"}
        size={18}
        className="text-current"
      />
      <span className="sr-only">{isDark ? "Dark" : "Light"}</span>
    </button>
  );
}
