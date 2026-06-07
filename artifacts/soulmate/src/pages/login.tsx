import { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Welcome back!" });
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        toast({ title: "Account created successfully!" });
      }
      if (auth.currentUser?.email === "tejraj487@gmail.com") {
        setLocation("/admin");
      } else {
        setLocation("/discover");
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message + " (Make sure Email/Password provider is enabled in Firebase Console!)",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast({ title: "Welcome back!" });
      if (auth.currentUser?.email === "tejraj487@gmail.com") {
        setLocation("/admin");
      } else {
        setLocation("/discover");
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 font-sans text-foreground">
      <div className="max-w-md w-full bg-card border-4 border-primary shadow-[8px_8px_0px_0px_theme(colors.primary.DEFAULT)] p-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-black uppercase tracking-tight aurora-text">
            {isLogin ? "Welcome back" : "Create an account"}
          </h2>
          <p className="text-muted-foreground font-bold mt-2">
            {isLogin ? "Sign in to your account" : "Join Soulmate today"}
          </p>
        </div>

        <Button 
          type="button" 
          className="w-full mb-6 py-6 font-bold text-lg bg-background text-foreground border-4 border-accent shadow-[4px_4px_0px_0px_theme(colors.accent.DEFAULT)] hover:shadow-[2px_2px_0px_0px_theme(colors.accent.DEFAULT)] hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-accent/10 transition-all flex items-center justify-center gap-3 rounded-none" 
          onClick={handleGoogleAuth} 
          disabled={loading}
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </Button>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t-4 border-muted" />
          </div>
          <div className="relative flex justify-center text-sm font-bold">
            <span className="px-4 bg-card text-muted-foreground border-4 border-muted uppercase tracking-wider">Or</span>
          </div>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="font-bold text-foreground uppercase tracking-wide">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="bg-background text-foreground border-4 border-muted-foreground rounded-none shadow-[4px_4px_0px_0px_theme(colors.muted.foreground)] focus:ring-0 focus-visible:ring-0 focus:outline-none focus:border-primary focus:shadow-[6px_6px_0px_0px_theme(colors.primary.DEFAULT)] transition-all text-lg p-3 h-auto"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password" className="font-bold text-foreground uppercase tracking-wide">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="bg-background text-foreground border-4 border-muted-foreground rounded-none shadow-[4px_4px_0px_0px_theme(colors.muted.foreground)] focus:ring-0 focus-visible:ring-0 focus:outline-none focus:border-primary focus:shadow-[6px_6px_0px_0px_theme(colors.primary.DEFAULT)] transition-all text-lg p-3 h-auto"
            />
          </div>

          <Button 
            type="submit" 
            className="w-full py-6 text-lg font-black uppercase tracking-wider bg-secondary text-secondary-foreground border-4 border-secondary shadow-[4px_4px_0px_0px_theme(colors.primary.DEFAULT)] hover:shadow-[2px_2px_0px_0px_theme(colors.primary.DEFAULT)] hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-secondary/90 transition-all rounded-none" 
            disabled={loading}
          >
            {loading ? "Please wait..." : (isLogin ? "Sign In" : "Sign Up")}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-lg font-black text-primary border-b-4 border-primary hover:bg-primary/20 transition-colors uppercase tracking-tight"
          >
            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
}
