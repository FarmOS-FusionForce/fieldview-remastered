import React from "react";
import { motion } from "framer-motion";

interface StatusCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
}

const variantClasses = {
  default: "border-border",
  success: "border-status-online/30",
  warning: "border-status-warning/30",
  danger: "border-status-offline/30",
};

const StatusCard: React.FC<StatusCardProps> = ({ label, value, unit, icon, variant = "default" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`bg-card rounded-xl border ${variantClasses[variant]} p-4 card-glow`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</span>
        <span className="text-muted-foreground">{icon}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold font-mono">{value}</span>
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </div>
    </motion.div>
  );
};

export default StatusCard;
