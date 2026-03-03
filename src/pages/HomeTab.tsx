import React from "react";
import { useAppState } from "@/contexts/AppContext";
import { useRealtimeRover } from "@/hooks/useRealtimeData";
import RoverSelector from "@/components/RoverSelector";
import ConnectionBadge from "@/components/ConnectionBadge";
import StatusCard from "@/components/StatusCard";
import AlertsPanel from "@/components/AlertsPanel";
import { Battery, Gauge, Thermometer, Droplets, Navigation, Bot } from "lucide-react";
import { motion } from "framer-motion";

const HomeTab: React.FC = () => {
  useRealtimeRover();
  const { selectedRover, roverStatus, telemetryData, connectionState, alerts } = useAppState();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-mono text-glow">FARM OS</h1>
          <p className="text-xs text-muted-foreground">Dashboard</p>
        </div>
        <ConnectionBadge state={connectionState} />
      </div>

      <RoverSelector />

      {!selectedRover ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-16 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <Bot className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-sm">Select a rover to view its status</p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-3">
            <StatusCard
              label="Battery"
              value={roverStatus?.battery ?? "--"}
              unit="%"
              icon={<Battery className="w-4 h-4" />}
              variant={roverStatus && roverStatus.battery < 20 ? "danger" : roverStatus && roverStatus.battery < 50 ? "warning" : "success"}
            />
            <StatusCard
              label="Mode"
              value={roverStatus?.mode ?? "--"}
              icon={<Navigation className="w-4 h-4" />}
            />
            <StatusCard
              label="Speed"
              value={telemetryData?.speed?.toFixed(1) ?? "--"}
              unit="m/s"
              icon={<Gauge className="w-4 h-4" />}
            />
            <StatusCard
              label="Temperature"
              value={telemetryData?.temperature?.toFixed(1) ?? "--"}
              unit="°C"
              icon={<Thermometer className="w-4 h-4" />}
            />
          </div>

          <StatusCard
            label="Humidity"
            value={telemetryData?.humidity?.toFixed(1) ?? "--"}
            unit="%"
            icon={<Droplets className="w-4 h-4" />}
          />

          {/* Mini Map Placeholder */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="h-40 grid-bg flex items-center justify-center relative">
              {telemetryData ? (
                <div className="text-center">
                  <div className="w-3 h-3 bg-primary rounded-full mx-auto mb-2 status-pulse shadow-[0_0_12px_hsl(var(--primary)/0.6)]" />
                  <p className="text-xs font-mono text-muted-foreground">
                    {telemetryData.lat.toFixed(6)}, {telemetryData.lng.toFixed(6)}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Heading: {telemetryData.heading}°
                  </p>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">No position data</p>
              )}
            </div>
          </div>

          <AlertsPanel alerts={alerts} />
        </motion.div>
      )}
    </div>
  );
};

export default HomeTab;
