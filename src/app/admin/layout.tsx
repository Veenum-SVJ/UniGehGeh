
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart2,
  BookCopy,
  LayoutDashboard,
  MessageSquare,
  PanelLeft,
  PenSquare,
  Users,
  Settings,
  Bell,
  Search,
  PlusCircle,
  LogOut,
  Video,
  Loader2,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/logo";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect, createContext, useContext, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { signOut } from "firebase/auth";

// Create a context for the search query
const AdminSearchContext = createContext({
  searchQuery: '',
  setSearchQuery: (query: string) => {},
});

export const useAdminSearch = () => useContext(AdminSearchContext);

export default function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: any;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const { auth, currentUser } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
        // The onAuthStateChanged listener in AuthProvider handles setting currentUser.
        // We just need to wait for it to be non-null.
        if (currentUser === null && pathname !== "/admin/login") {
            router.push("/admin/login");
        } else {
            setLoading(false);
        }
    };

    const unsubscribe = auth.onAuthStateChanged(user => {
        if (!user && pathname !== "/admin/login") {
            router.push("/admin/login");
        } else {
            setLoading(false);
        }
    });

    return () => unsubscribe();
  }, [pathname, router, auth, currentUser]);

  const handleLogout = async () => {
    try {
        await signOut(auth);
        router.push("/admin/login");
    } catch (error) {
        console.error("Logout failed", error);
    }
  };

  if (pathname === "/admin/login") {
    return (
      <div className="bg-muted/40 min-h-screen">
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 animate-fade-in">
          {children}
        </main>
      </div>
    )
  }

  if (loading) {
      return (
          <div className="flex h-screen items-center justify-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
      )
  }

  const navItems = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/courses", label: "Courses", icon: BookCopy },
    { href: "/admin/users", label: "Users", icon: Users },
    { href: "/admin/forum", label: "Forum", icon: MessageSquare },
    { href: "/admin/analytics", label: "Analytics", icon: BarChart2 },
    { href: "/admin/content", label: "Content", icon: PenSquare },
    { href: "/admin/media", label: "Media", icon: Video },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];
  
  const NavLink = ({ item }: { item: typeof navItems[0] }) => {
    const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/admin");
    
    if (item.href === "/admin" && navItems.some(i => i.href !== "/admin" && pathname.startsWith(i.href))) {
      return (
         <Link
          href={item.href}
          className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary text-muted-foreground`}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
      )
    }

    return (
        <Link
          href={item.href}
          className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${
            isActive ? "bg-muted text-primary" : "text-muted-foreground"
          }`}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
    );
  }

  const sidebarContent = (
    <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
                <Logo />
                 <span className="font-bold">Admin</span>
            </Link>
        </div>
        <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                {navItems.map(item => <NavLink key={item.href} item={item} />)}
            </nav>
        </div>
    </div>
  )

  return (
    <AdminSearchContext.Provider value={{ searchQuery, setSearchQuery }}>
      <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] bg-muted/40">
        <div className="hidden border-r bg-background md:block">
          {sidebarContent}
        </div>
        <div className="flex flex-col">
          <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
              <Sheet>
                  <SheetTrigger asChild>
                      <Button
                          variant="outline"
                          size="icon"
                          className="shrink-0 md:hidden"
                      >
                          <PanelLeft className="h-5 w-5" />
                          <span className="sr-only">Toggle navigation menu</span>
                      </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="flex flex-col p-0">
                      {sidebarContent}
                  </SheetContent>
              </Sheet>
              <div className="w-full flex-1">
                 <form>
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search users, courses, posts..."
                        className="w-full appearance-none bg-background pl-8 shadow-none md:w-2/3 lg:w-1/3"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </form>
              </div>
               <Button asChild size="sm" className="ml-auto gap-1">
                  <Link href="/admin/courses">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                      New Course
                    </span>
                  </Link>
                </Button>
              <Button variant="outline" size="icon" className="ml-auto h-8 w-8 shrink-0">
                  <Bell className="h-4 w-4" />
                  <span className="sr-only">Toggle notifications</span>
              </Button>
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                      <Button variant="secondary" size="icon" className="rounded-full">
                          <Avatar className="h-8 w-8">
                              <AvatarImage src="https://placehold.co/40x40.png" />
                              <AvatarFallback>{currentUser?.email?.charAt(0).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <span className="sr-only">Toggle user menu</span>
                      </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                      <DropdownMenuLabel>{currentUser?.email}</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Settings</DropdownMenuItem>
                      <DropdownMenuItem>Support</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Logout</span>
                      </DropdownMenuItem>
                  </DropdownMenuContent>
              </DropdownMenu>
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 animate-fade-in">
            {children}
          </main>
        </div>
      </div>
    </AdminSearchContext.Provider>
  );
}
