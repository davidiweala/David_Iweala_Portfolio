"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(true);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    try {
      setHintDismissed(localStorage.getItem("theme-hint") === "1");
    } catch {
      setHintDismissed(false);
    }
    setMounted(true);
  }, []);

  const apply = (next: Theme) => {
    document.documentElement.classList.toggle("dark", next === "dark");
    setTheme(next);
    setHintDismissed(true);
    try {
      localStorage.setItem("theme", next);
      localStorage.setItem("theme-hint", "1");
    } catch {}
  };

  const showHint = mounted && theme === "light" && !hintDismissed;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => apply(theme === "dark" ? "light" : "dark")}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary-sky hover:text-primary-sky"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      {showHint && (
        <button
          type="button"
          onClick={() => apply("dark")}
          className="absolute right-0 top-full mt-3 flex animate-bounce items-center gap-1.5 whitespace-nowrap rounded-full bg-primary-sky px-3 py-1.5 text-xs font-medium text-white shadow-lg [animation-iteration-count:3]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Try dark mode
        </button>
      )}
    </div>
  );
}
