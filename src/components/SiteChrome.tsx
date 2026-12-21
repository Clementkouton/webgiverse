"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

/* Chrome vitrine : Navbar + Footer du site public.
   Sur l'espace client (/espace-client/dashboard/** et /espace-client/connexion),
   le chrome vitrine est masqué automatiquement via usePathname : ces routes
   utilisent exclusivement PortalShell (sidebar gauche + topbar recherche ⌘K,
   notifications, ThemeToggle, menu utilisateur) — skill design-webgiverse §4. */

const PORTAL_PREFIXES = ["/espace-client/dashboard", "/espace-client/connexion"];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPortalRoute = PORTAL_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (isPortalRoute) {
    return <div className="flex min-h-screen w-full flex-col overflow-x-hidden">{children}</div>;
  }

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
