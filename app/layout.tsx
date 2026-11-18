import type { Metadata } from "next";
import { founders, interTight, martianMono } from "./fonts";
import { ThemeScript } from "@flatpay-miscellaneous/lab-kit";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flatpay Presentation Starter",
  description: "A ready-to-run template for building Flatpay presentation microsites.",
  robots: "noindex, nofollow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interTight.variable} ${founders.variable} ${martianMono.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
