
"use client";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader className="non-printable" />
        <main className="flex-1">
          {children}
        </main>
        <SiteFooter className="non-printable" />
      </div>
  );
}
