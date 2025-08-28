import { MainNav } from "@/components/main-nav";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
    className?: string;
}

export function SiteHeader({ className }: SiteHeaderProps) {
  return (
    <header className={cn("sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm", className)}>
      <div className="container flex h-16 items-center">
        <MainNav />
      </div>
    </header>
  );
}
