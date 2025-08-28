
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/exam", label: "Exam" },
  { href: "/enroll", label: "Enroll" },
  { href: "/forum", label: "Forum" },
  { href: "/about", label: "About" },
];

const NavLink = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void; }) => {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "transition-colors hover:text-primary",
        pathname === href ? "text-primary" : "text-muted-foreground"
      )}
    >
      {children}
    </Link>
  );
};


export function MainNav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="flex w-full items-center justify-between">
      <Link href="/" className="mr-6 flex items-center space-x-2">
        <Logo />
      </Link>
      <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
        {navLinks.map((link) => (
          <NavLink key={link.href} href={link.href}>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="hidden items-center gap-4 md:flex">
        <Button asChild variant="ghost">
          <Link href="/dashboard">Login</Link>
        </Button>
        <Button asChild>
          <Link href="/enroll">Get Started</Link>
        </Button>
      </div>
      <div className="md:hidden">
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="flex flex-col gap-6 p-6">
              <Link href="/" onClick={closeMobileMenu}>
                <Logo />
              </Link>
              <nav className="grid gap-4">
                {navLinks.map((link) => (
                  <NavLink key={link.href} href={link.href} onClick={closeMobileMenu}>
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div className="flex flex-col gap-4">
                 <Button asChild variant="ghost">
                  <Link href="/dashboard" onClick={closeMobileMenu}>Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/enroll" onClick={closeMobileMenu}>Get Started</Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
