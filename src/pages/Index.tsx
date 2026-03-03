import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import LoginPage from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";

const Index: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return user ? <Dashboard /> : <LoginPage />;
};

export default Index;
