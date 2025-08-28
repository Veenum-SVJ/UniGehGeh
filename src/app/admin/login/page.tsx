
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/logo";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { useAuth } from "@/lib/auth-context";
import { Loader2 } from "lucide-react";

// This should be stored in a more secure way in a real production app (e.g., environment variables)
const ADMIN_EMAIL = "admin@unigehgeh.com";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { auth } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (email.toLowerCase() !== ADMIN_EMAIL) {
        toast({
            title: "Access Denied",
            description: "This email address is not authorized for admin access.",
            variant: "destructive",
        });
        setLoading(false);
        return;
    }

    try {
      // First, try to sign in
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Login Successful",
        description: "Welcome back, Admin!",
      });
      router.push("/admin");
    } catch (error: any) {
        // If sign-in fails because the user doesn't exist, try to create the user
        if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found') {
            try {
                await createUserWithEmailAndPassword(auth, email, password);
                toast({
                    title: "Admin Account Created",
                    description: "Your admin account has been created. Welcome!",
                });
                router.push("/admin");
            } catch (creationError: any) {
                console.error("Firebase Admin Creation Error: ", creationError);
                toast({
                    title: "Login Failed",
                    description: creationError.message || "An unexpected error occurred during account creation.",
                    variant: "destructive",
                });
            }
        } else {
            console.error("Firebase Auth Error: ", error);
            toast({
                title: "Login Failed",
                description: error.message || "Invalid email or password.",
                variant: "destructive",
            });
        }
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader className="space-y-4 text-center">
          <div className="flex justify-center">
            <Logo />
          </div>
          <CardTitle className="text-2xl font-bold font-headline">Admin Login</CardTitle>
          <CardDescription>
            Enter your credentials to access the dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
