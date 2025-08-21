import { Twitter, Facebook, Instagram } from "lucide-react";
import Link from "next/link";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container grid grid-cols-1 gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center">
            <Logo />
          </Link>
          <p className="text-sm text-muted-foreground">
            The premier institution for wisdom and understanding.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm md:grid-cols-3 md:col-span-3">
          <div className="grid gap-2">
            <h3 className="font-semibold">Quick Links</h3>
            <Link href="/" className="text-muted-foreground hover:text-primary">Home</Link>
            <Link href="/courses" className="text-muted-foreground hover:text-primary">Courses</Link>
            <Link href="/enroll" className="text-muted-foreground hover:text-primary">Enroll</Link>
          </div>
          <div className="grid gap-2">
            <h3 className="font-semibold">Community</h3>
            <Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link>
            <Link href="/forum" className="text-muted-foreground hover:text-primary">Forum</Link>
            <Link href="/admin" className="text-muted-foreground hover:text-primary">Admin</Link>
          </div>
          <div className="grid gap-2">
            <h3 className="font-semibold">Connect</h3>
            <div className="flex gap-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container flex items-center justify-between py-4 text-sm text-muted-foreground">
          <div>
            <Link href="/admin/login" className="hover:text-primary">©</Link> 2024 GehGeh University. All Rights Reserved.
          </div>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
