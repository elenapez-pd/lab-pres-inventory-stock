import { LabNavBar } from "@flatpay-dk/lab-kit";
import { ThemeToggle } from "./theme-toggle";

export function StarterNavBar() {
  return <LabNavBar badge="Starter" themeToggle={<ThemeToggle />} />;
}
