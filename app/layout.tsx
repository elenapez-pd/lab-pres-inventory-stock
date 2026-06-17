import type { Metadata } from "next";
import { founders, interTight, martianMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flatpay Presentation Starter",
  description: "A ready-to-run template for building Flatpay presentation microsites.",
  robots: "noindex, nofollow",
};

// Resolve the theme before first paint so the canonical tokens (which switch on
// [data-theme="dark"]) never flash — saved choice first, OS preference otherwise.
const themeBootScript = `(function(){try{var s=localStorage.getItem('flatpay-theme');var p=window.matchMedia('(prefers-color-scheme: dark)').matches;var d=s==='dark'||(s!=='light'&&p);if(d)document.documentElement.setAttribute('data-theme','dark');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interTight.variable} ${founders.variable} ${martianMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
