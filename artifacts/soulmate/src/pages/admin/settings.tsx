import { AdminLayout } from "@/components/AdminLayout";
import { useAuth } from "@/components/AuthProvider";
import { useState } from "react";
import { updateEmail, updatePassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function AdminSettings() {
  const { user } = useAuth();
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      if (auth.currentUser) {
        if (newEmail) {
          await updateEmail(auth.currentUser, newEmail);
        }
        if (newPassword) {
          await updatePassword(auth.currentUser, newPassword);
        }
        setMessage("Credentials updated successfully.");
        setNewEmail("");
        setNewPassword("");
      }
    } catch (err: any) {
      setError(err.message || "Failed to update credentials. You may need to log in again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="font-sans">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border-4 border-primary p-6 shadow-[4px_4px_0px_0px_theme(colors.primary.DEFAULT)] mb-8">
            <h2 className="text-4xl font-black uppercase tracking-tight aurora-text">Admin Settings</h2>
            <p className="text-muted-foreground font-bold mt-2 text-lg">Manage your admin account credentials below.</p>
          </div>
          
          <div className="bg-card border-4 border-secondary p-6 sm:p-8 shadow-[8px_8px_0px_0px_theme(colors.secondary.DEFAULT)]">
            <h3 className="text-2xl font-black uppercase tracking-wide text-foreground mb-4 border-b-4 border-secondary pb-4">Profile Details</h3>
            <div className="mb-6 text-lg font-bold text-foreground bg-card border-4 border-accent p-4 shadow-[4px_4px_0px_0px_theme(colors.accent.DEFAULT)]">
              Current Email: <span className="font-black bg-background px-2 border-2 border-accent inline-block ml-2">{user?.email || "Loading..."}</span>
            </div>

            {message && <div className="mb-6 p-4 border-4 border-primary bg-primary/20 text-primary font-bold uppercase tracking-wide shadow-[4px_4px_0px_0px_theme(colors.primary.DEFAULT)]">{message}</div>}
            {error && <div className="mb-6 p-4 border-4 border-destructive bg-destructive/20 text-destructive font-bold uppercase tracking-wide shadow-[4px_4px_0px_0px_theme(colors.destructive.DEFAULT)]">{error}</div>}

            <form onSubmit={handleUpdate} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-lg font-black uppercase tracking-wide text-foreground">New Email Address</label>
                <input 
                  type="email" 
                  value={newEmail}
                  onChange={e => setNewEmail(e.target.value)}
                  placeholder="Enter new email (optional)"
                  className="w-full border-4 border-muted-foreground rounded-none shadow-[4px_4px_0px_0px_theme(colors.muted.foreground)] focus:ring-0 focus-visible:ring-0 focus:outline-none focus:border-primary focus:shadow-[6px_6px_0px_0px_theme(colors.primary.DEFAULT)] transition-shadow text-lg p-3 bg-background text-foreground" 
                />
              </div>
              <div className="space-y-2">
                <label className="block text-lg font-black uppercase tracking-wide text-foreground">New Password</label>
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="Enter new password (optional)"
                  className="w-full border-4 border-muted-foreground rounded-none shadow-[4px_4px_0px_0px_theme(colors.muted.foreground)] focus:ring-0 focus-visible:ring-0 focus:outline-none focus:border-primary focus:shadow-[6px_6px_0px_0px_theme(colors.primary.DEFAULT)] transition-shadow text-lg p-3 bg-background text-foreground" 
                />
              </div>
              <button 
                type="submit" 
                disabled={loading || (!newEmail && !newPassword)}
                className="w-full py-4 mt-4 text-xl font-black uppercase tracking-widest bg-primary text-primary-foreground border-4 border-primary shadow-[4px_4px_0px_0px_theme(colors.primary.DEFAULT)] hover:shadow-[2px_2px_0px_0px_theme(colors.primary.DEFAULT)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all rounded-none disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0px_0px_theme(colors.primary.DEFAULT)]"
              >
                {loading ? "Updating..." : "Update Credentials"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
