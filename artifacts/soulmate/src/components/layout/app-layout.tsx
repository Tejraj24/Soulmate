import React, { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Compass, MessageCircleHeart, User2, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { auth } from "@/lib/firebase";
import { useGetMyProfile } from "@workspace/api-client-react";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const { loading, user } = useAuth();
  const signOut = () => auth.signOut();

  // Check if profile exists; if 404, redirect to onboarding
  const { isError, error } = useGetMyProfile({
    query: {
      enabled: !!user && !location.startsWith("/onboarding"),
      retry: false, // Don't retry on 404
    }
  });

  useEffect(() => {
    if (loading) return;
    if (!user) {
      setLocation("/login");
    } else if (isError) {
      const status = (error as any)?.status;
      if (status === 401) {
        auth.signOut();
        setLocation("/login");
      } else if (status === 404 && !location.startsWith("/onboarding") && !location.startsWith("/admin")) {
        setLocation("/onboarding");
      }
    }
  }, [loading, user, isError, error, setLocation, location]);

  const navItems = [
    { icon: Compass, label: "Discover", href: "/discover" },
    { icon: MessageCircleHeart, label: "Matches", href: "/matches" },
    { icon: User2, label: "Profile", href: "/profile" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row overflow-hidden selection:bg-primary/30">
      {/* Background aurora effect */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-0 w-[40%] h-[40%] rounded-full bg-primary/20 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] rounded-full bg-secondary/20 blur-[100px]" />
      </div>

      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 z-10 glass-panel border-x-0 border-t-0 sticky top-0">
        <div className="font-serif text-xl font-bold tracking-wider aurora-text">Soulmate</div>
        <button onClick={() => signOut()} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <LogOut className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 glass-panel border-y-0 border-l-0 z-10 h-screen sticky top-0 px-4 py-8">
        <div className="font-serif text-2xl font-bold tracking-wider aurora-text px-4 mb-12">
          Soulmate
        </div>
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = location.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center gap-4 px-4 py-3 rounded-2xl cursor-pointer transition-all duration-300 ${isActive ? 'bg-white/10 text-white shadow-[0_0_20px_-5px_rgba(255,255,255,0.1)]' : 'text-white/50 hover:bg-white/5 hover:text-white'}`}>
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
                  <span className="font-medium tracking-wide">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
        
        <div className="mt-auto">
          <button onClick={() => signOut()} className="flex items-center gap-4 px-4 py-3 rounded-2xl cursor-pointer transition-all duration-300 text-white/50 hover:bg-white/5 hover:text-white w-full text-left">
            <LogOut className="w-5 h-5" />
            <span className="font-medium tracking-wide">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative z-10 overflow-y-auto h-[calc(100vh-73px-64px)] md:h-screen">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden glass-panel border-x-0 border-b-0 sticky bottom-0 z-50 flex items-center justify-around p-4 pb-safe">
        {navItems.map((item) => {
          const isActive = location.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <div className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${isActive ? 'text-primary' : 'text-white/50 hover:text-white'}`}>
                <item.icon className="w-6 h-6" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
