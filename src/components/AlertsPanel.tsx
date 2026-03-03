import React from "react";
import { AlertTriangle, Info, AlertOctagon } from "lucide-react";

interface Alert {
  type: string;
  severity: "LOW" | "MEDIUM" | "HIGH";
  message: string;
  timestamp: string;
}

interface AlertsPanelProps {
  alerts: Alert[];
}

const severityConfig = {
  LOW: { icon: Info, color: "text-status-online border-status-online/20 bg-status-online/5" },
  MEDIUM: { icon: AlertTriangle, color: "text-status-warning border-status-warning/20 bg-status-warning/5" },
  HIGH: { icon: AlertOctagon, color: "text-status-offline border-status-offline/20 bg-status-offline/5" },
};

const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts }) => {
  if (alerts.length === 0) {
    return (
      <div className="bg-card rounded-xl border border-border p-4 text-center text-muted-foreground text-sm">
        No recent alerts
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Recent Alerts</h3>
      {alerts.map((alert, i) => {
        const { icon: Icon, color } = severityConfig[alert.severity];
        return (
          <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border ${color}`}>
            <Icon className="w-4 h-4 mt-0.5 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{alert.message}</p>
              <p className="text-xs text-muted-foreground">{alert.type}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AlertsPanel;
