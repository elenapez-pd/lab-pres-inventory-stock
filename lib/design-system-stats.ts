import fs from "node:fs";
import path from "node:path";

// Read directly from the installed packages so these numbers can never drift
// from what's actually in node_modules — no hand-maintained counts to forget
// to update after a `pnpm up`.

function readInstalledVersion(pkg: string): string {
  const pkgJsonPath = path.join(process.cwd(), "node_modules", pkg, "package.json");
  const { version } = JSON.parse(fs.readFileSync(pkgJsonPath, "utf8")) as { version: string };
  return version;
}

function countDesignTokens(): number {
  const tokensPath = path.join(
    process.cwd(),
    "node_modules/@flatpay-dk/portal-ui/dist/styles/tokens.css",
  );
  const css = fs.readFileSync(tokensPath, "utf8");
  const matches = css.match(/^\s*--[a-zA-Z0-9-]+:/gm) ?? [];
  return new Set(matches).size;
}

function countDocumentedComponents(): number {
  const registryPath = path.join(
    process.cwd(),
    "node_modules/@flatpay-dk/lab-kit/src/dev-mode/component-registry.generated.json",
  );
  const registry = JSON.parse(fs.readFileSync(registryPath, "utf8")) as Record<
    string,
    { package: "portal-ui" | "lab-kit"; docsUrl: string | null }
  >;
  const documentedPages = new Set(
    Object.values(registry)
      .filter((entry) => entry.docsUrl)
      .map((entry) => `${entry.package}:${entry.docsUrl}`),
  );
  return documentedPages.size;
}

export const designSystemStats = {
  portalUiVersion: readInstalledVersion("@flatpay-dk/portal-ui"),
  labKitVersion: readInstalledVersion("@flatpay-dk/lab-kit"),
  tailwindPresetVersion: readInstalledVersion("@flatpay-dk/tailwind-preset"),
  componentCount: countDocumentedComponents(),
  tokenCount: countDesignTokens(),
};
