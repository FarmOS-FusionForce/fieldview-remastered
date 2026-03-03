import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { AppProvider } from "@/contexts/AppContext";
import BottomNav from "@/components/BottomNav";
import HomeTab from "@/pages/HomeTab";
import ControlTab from "@/pages/ControlTab";
import AnalyticsTab from "@/pages/AnalyticsTab";
import FarmsTab from "@/pages/FarmsTab";
import ProfileTab from "@/pages/ProfileTab";
import { AnimatePresence, motion } from "framer-motion";

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState("home");

  const tabs: Record<string, React.ReactNode> = {
    home: <HomeTab />,
    control: <ControlTab />,
    analytics: <AnalyticsTab />,
    farms: <FarmsTab />,
    profile: <ProfileTab />,
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <main className="max-w-lg mx-auto px-4 pt-4 pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
            >
              {tabs[activeTab]}
            </motion.div>
          </AnimatePresence>
        </main>
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </AppProvider>
  );
};

export default Dashboard;
