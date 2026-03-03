import React from "react";
import { Wifi, WifiOff, AlertTriangle } from "lucide-react";

interface ConnectionBadgeProps {
  state: "connected" | "degraded" | "disconnected";
}

const ConnectionBadge: React.FC<ConnectionBadgeProps> = ({ state }) => {
  const config = {
    connected: { icon: Wifi, label: "Online", color: "text-status-online bg-status-online/10 border-status-online/30" },
    degraded: { icon: AlertTriangle, label: "Degraded", color: "text-status-warning bg-status-warning/10 border-status-warning/30" },
    disconnected: { icon: WifiOff, label: "Offline", color: "text-status-offline bg-status-offline/10 border-status-offline/30" },
  };

  const { icon: Icon, label, color } = config[state];

  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${color}`}>
      <Icon className="w-3 h-3" />
      <span>{label}</span>
      {state === "connected" && <span className="w-1.5 h-1.5 rounded-full bg-status-online status-pulse" />}
    </div>
  );
};

export default ConnectionBadge;
