import localFont from "next/font/local";
import { interTight, martianMono } from "@flatpay-miscellaneous/lab-kit/fonts";

// Founders Grotesk X-Condensed is a Klim commercial face and is NOT shipped in
// @flatpay-miscellaneous/lab-kit. Flatpay holds the licence and keeps the binaries in
// /app/fonts, wired as --font-display. Inter Tight (--font-sans) and Martian Mono
// (--font-mono) come from @flatpay-miscellaneous/lab-kit/fonts.
export const founders = localFont({
  src: [
    { path: "./fonts/FoundersGroteskX-Condensed-Semibold.otf", weight: "600", style: "normal" },
    { path: "./fonts/FoundersGroteskX-Condensed-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

export { interTight, martianMono };
