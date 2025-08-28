
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { Home, LogOut, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { signOut } from "firebase/auth";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { auth, currentUser } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
        if (!user && pathname !== "/login") {
            router.push("/login");
        } else {
            setLoading(false);
        }
    });

    return () => unsubscribe();
  }, [pathname, router, auth]);

  const handleLogout = async () => {
    try {
        await signOut(auth);
        router.push("/login");
    } catch (error) {
        console.error("Logout failed", error);
    }
  };

  if (loading) {
      return (
          <div className="flex h-screen items-center justify-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
      )
  }
  
  if (pathname === '/login') {
      return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
            <div className="container flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-semibold">
                    <Logo />
                </Link>
                <div className="flex items-center gap-4">
                     <Button asChild variant="outline">
                        <Link href="/"><Home className="mr-2 h-4 w-4" /> Home</Link>
                    </Button>
                    <Button variant="ghost" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                    </Button>
                </div>
            </div>
        </header>
        <main className="flex-1">
            {children}
        </main>
    </div>
  );
}
