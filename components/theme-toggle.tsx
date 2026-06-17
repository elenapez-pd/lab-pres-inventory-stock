"use client";

import * as React from "react";
import { LabNavBarThemeToggle } from "@flatpay-dk/lab-kit";

export function ThemeToggle() {
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setTheme(
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light",
    );
    setMounted(true);
  }, []);

  function commit(next: "light" | "dark") {
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("flatpay-theme", next);
    } catch {
      // private mode / embedded context
    }
    setTheme(next);
  }

  if (!mounted) {
    return <span aria-hidden="true" className="inline-block h-12 w-12 shrink-0" />;
  }

  return <LabNavBarThemeToggle theme={theme} onToggle={commit} />;
}
