import { useState } from "react";
import { useLocation } from "wouter";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, ShieldCheck, Users } from "lucide-react";

export default function Login() {
  const [_, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState("caregiver");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Fake auth delay
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background relative overflow-hidden p-4">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background z-0" />
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="w-full max-w-md z-10 relative animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-8">
          <div className="mb-6 p-4 rounded-2xl bg-primary/5 border border-primary/10 shadow-[0_0_40px_-10px_hsl(var(--color-caivra-aqua)/0.3)]">
            <Logo className="w-16 h-16" />
          </div>
          <h1 className="text-3xl font-display font-bold text-center mb-2">Welcome Back</h1>
          <p className="text-muted-foreground text-center">Smart Care. Safe Everywhere.</p>
        </div>

        <Card className="glass-panel border-white/5 shadow-2xl">
          <CardHeader className="pb-2">
            <Tabs defaultValue="caregiver" className="w-full" onValueChange={setRole}>
              <TabsList className="grid w-full grid-cols-3 bg-muted/50">
                <TabsTrigger value="family">Family</TabsTrigger>
                <TabsTrigger value="caregiver">Caregiver</TabsTrigger>
                <TabsTrigger value="admin">Admin</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  placeholder="name@example.com" 
                  className="bg-background/50 border-white/10 focus-visible:ring-primary"
                  defaultValue={role === 'admin' ? 'admin@caivra.com' : 'sarah@care.com'}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  className="bg-background/50 border-white/10 focus-visible:ring-primary"
                  defaultValue="password"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 text-base bg-primary hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/25 mt-2"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : (
                  <span className="flex items-center gap-2">
                    Sign In <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 grid grid-cols-3 gap-4 text-center text-xs text-muted-foreground">
          <div className="flex flex-col items-center gap-2">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span>Privacy First</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
              <Users className="w-4 h-4" />
            </div>
            <span>Family Circle</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span>AI Safety</span>
          </div>
        </div>
      </div>
    </div>
  );
}
