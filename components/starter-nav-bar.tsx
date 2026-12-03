import { LabNavBar, LabNavBarThemeToggle } from "@flatpay-miscellaneous/lab-kit";

const LINKS = [
  { href: "#sources", label: "Sources" },
  { href: "#patterns", label: "Patterns" },
  { href: "#evidence-gap", label: "Evidence gap" },
  { href: "#built", label: "What we built" },
  { href: "#decisions", label: "Decisions" },
  { href: "#open", label: "Open questions" },
  { href: "#edge-cases", label: "Edge cases" },
  { href: "#v2", label: "Scoping v2" },
  { href: "#links", label: "Links" },
];

export function StarterNavBar() {
  return (
    <>
      {/* Nine links don't fit on a phone. The "Jump to" chips in the page header replace them there. */}
      <style>{`@media (max-width: 767px) { [data-flatpay-lab-nav] nav[aria-label="App navigation"] { display: none; } }`}</style>
      <LabNavBar badge="Inventory" links={LINKS} themeToggle={<LabNavBarThemeToggle />} />
    </>
  );
}
