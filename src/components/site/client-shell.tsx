"use client";

import { useEffect, useState, type ReactNode, lazy, Suspense } from "react";

/**
 * Wraps SiteShell so it only renders after client-side mount.
 * This prevents Radix UI hydration warnings caused by server/client
 * ID generation mismatches (Radix uses useId which differs between
 * server and client renders).
 *
 * On the server and first client render, children render bare (no navbar/footer).
 * After mount, the full SiteShell wraps them.
 */

// Lazy-load SiteShell so its Radix components only render on the client
const SiteShell = lazy(() =>
  import("@/components/site/site-shell").then((m) => ({ default: m.SiteShell }))
);

export function ClientShell({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    // Server render: just the children (no Radix components)
    return <>{children}</>;
  }

  // Client render after mount: full shell with Navbar, Footer, modals, etc.
  return (
    <Suspense fallback={<>{children}</>}>
      <SiteShell>{children}</SiteShell>
    </Suspense>
  );
}
