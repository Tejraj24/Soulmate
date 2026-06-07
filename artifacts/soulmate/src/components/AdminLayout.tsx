import { Link, useLocation } from "wouter";
import { Users, BarChart3, MessageSquare, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useEffect } from "react";
import { auth } from "@/lib/firebase";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const { user, loading } = useAuth();
  const signOut = () => auth.signOut();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      setLocation("/login");
    }
  }, [user, loading, setLocation]);

  const links = [
    { href: "/admin", label: "Dashboard", icon: BarChart3 },
    { href: "/admin/users", label: "Users", icon: Users },
    { href: "/admin/chats", label: "Chats & Matches", icon: MessageSquare },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-background font-sans text-foreground">
      <aside className="w-64 bg-card border-r-4 border-primary flex flex-col shadow-[4px_0px_0px_0px_theme(colors.primary.DEFAULT)] z-10">
        <div className="p-6">
          <h1 className="text-3xl font-black uppercase tracking-tight aurora-text">
            Admin Panel
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-3">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href} className={`flex items-center space-x-3 px-4 py-3 border-2 border-accent shadow-[4px_4px_0px_0px_theme(colors.accent.DEFAULT)] hover:shadow-[2px_2px_0px_0px_theme(colors.accent.DEFAULT)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase font-bold tracking-wide rounded-none ${
                  isActive ? "bg-accent text-accent-foreground" : "bg-card text-foreground hover:bg-accent/10"
                }`}>
                  <Icon className="w-5 h-5" />
                  <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t-4 border-primary bg-card">
          <button onClick={() => signOut()} className="flex items-center space-x-3 px-4 py-3 w-full bg-secondary text-secondary-foreground border-2 border-secondary shadow-[4px_4px_0px_0px_theme(colors.primary.DEFAULT)] hover:shadow-[2px_2px_0px_0px_theme(colors.primary.DEFAULT)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase font-bold tracking-wide rounded-none">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      
      <main className="flex-1 overflow-auto bg-background">
        {loading || !user ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-none h-8 w-8 border-4 border-primary border-t-transparent"></div>
          </div>
        ) : (
          <div className="p-8">
            {children}
          </div>
        )}
      </main>
    </div>
  );
}
