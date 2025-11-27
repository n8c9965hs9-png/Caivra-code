import { useState } from "react";
import { useLocation, Link } from "wouter";
import { 
  LayoutDashboard, 
  Users, 
  MessageCircle, 
  Building2, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Bell
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import caivraLogo from '@assets/D3E7924B-C7E7-4CD9-B79A-BFC108186A90_1764133313301.png';

interface AppLayoutProps {
  children: React.ReactNode;
  role?: 'Family' | 'Caregiver' | 'Admin';
}

export function AppLayout({ children, role = 'Caregiver' }: AppLayoutProps) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Resident', href: '/resident/1', icon: Users }, // Default to resident 1
    { name: 'Caivra Circle', href: '/circle', icon: MessageCircle },
    { name: 'Facility', href: '/facility', icon: Building2, adminOnly: true },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const filteredNav = navigation.filter(item => !item.adminOnly || role === 'Admin');

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center pl-4">
        <Logo className="w-10 h-10" />
      </div>
      
      <div className="flex-1 px-4 py-4 space-y-1">
        {filteredNav.map((item) => {
          const isActive = location.startsWith(item.href);
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer
                  ${isActive 
                    ? 'bg-sidebar-primary/10 text-sidebar-primary shadow-[0_0_15px_-5px_hsl(var(--primary)/0.3)] border border-sidebar-primary/10' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }
                `}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {item.name}
              </div>
            </Link>
          );
        })}
      </div>

      <div className="p-4 mt-auto border-t border-white/5">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/5">
          <Avatar className="h-9 w-9 border border-white/10">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Nurse Sarah</p>
            <p className="text-xs text-muted-foreground truncate">Caregiver</p>
          </div>
          <Link href="/login">
             <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
              <LogOut className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex overflow-hidden selection:bg-primary/20">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-white/5 bg-sidebar backdrop-blur-xl fixed inset-y-0 z-50">
        <SidebarContent />
      </aside>

      {/* Mobile Header & Content */}
      <div className="flex-1 flex flex-col md:pl-64 transition-all duration-300 relative">
        
        {/* Large Centered Backdrop Logo */}
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0 opacity-[0.03]">
           <img src={caivraLogo} alt="" className="w-[80%] max-w-[800px] object-contain grayscale" />
        </div>

        <header className="h-16 border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-40 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4 md:hidden">
            <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-ml-2">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64 bg-sidebar border-r border-border/40">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <Logo className="w-8 h-8" showText={false} />
          </div>

          <div className="flex-1 hidden md:block">
            {/* Breadcrumbs or Page Title could go here */}
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground hover:bg-white/5">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-background" />
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative z-10">
           {/* Background Gradient Blob - More subtle for dark theme */}
           <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
              <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
              <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-slate-500/5 blur-[120px]" />
           </div>
           
           <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             {children}
           </div>
        </main>
      </div>
    </div>
  );
}
