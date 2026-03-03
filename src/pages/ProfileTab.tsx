import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { UserCircle, Mail, Lock, LogOut, Info } from "lucide-react";
import { toast } from "sonner";

const ProfileTab: React.FC = () => {
  const { user, logout, changePassword } = useAuth();
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!newPassword || newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await changePassword(newPassword);
      toast.success("Password updated");
      setNewPassword("");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold font-mono">PROFILE</h1>

      <div className="bg-card border border-border rounded-xl p-5 card-glow">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
            <UserCircle className="w-7 h-7 text-primary" />
          </div>
          <div>
            <p className="font-semibold">{user?.displayName || user?.email?.split("@")[0]}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
              <Mail className="w-3 h-3" />
              <span>{user?.email}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-4 space-y-3">
        <h3 className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
          <Lock className="w-3 h-3" /> Change Password
        </h3>
        <input
          type="password"
          placeholder="New password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <button
          onClick={handleChangePassword}
          disabled={loading}
          className="w-full py-2.5 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:brightness-110 transition disabled:opacity-50"
        >
          Update Password
        </button>
      </div>

      <button
        onClick={logout}
        className="w-full py-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl text-sm font-medium flex items-center justify-center gap-2"
      >
        <LogOut className="w-4 h-4" />
        Sign Out
      </button>

      <div className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1 pt-4">
        <Info className="w-3 h-3" />
        Farm OS v1.0.0
      </div>
    </div>
  );
};

export default ProfileTab;
