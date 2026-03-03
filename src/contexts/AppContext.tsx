import React, { createContext, useContext, useState } from "react";

interface TelemetryData {
  lat: number;
  lng: number;
  speed: number;
  heading: number;
  temperature: number;
  humidity: number;
  obstacle: boolean;
  timestamp: number;
}

interface RoverStatus {
  farm_id: string;
  status: "online" | "offline";
  battery: number;
  mode: "AUTO" | "MANUAL";
  last_seen: number;
}

interface Alert {
  type: string;
  severity: "LOW" | "MEDIUM" | "HIGH";
  message: string;
  timestamp: string;
}

interface CommandState {
  type: string;
  payload: object;
  timestamp: number;
  status: "PENDING" | "EXECUTED" | "FAILED";
}

interface AppState {
  selectedRover: string | null;
  setSelectedRover: (id: string | null) => void;
  telemetryData: TelemetryData | null;
  setTelemetryData: (data: TelemetryData | null) => void;
  roverStatus: RoverStatus | null;
  setRoverStatus: (status: RoverStatus | null) => void;
  alerts: Alert[];
  setAlerts: (alerts: Alert[]) => void;
  connectionState: "connected" | "degraded" | "disconnected";
  setConnectionState: (state: "connected" | "degraded" | "disconnected") => void;
  commandState: CommandState | null;
  setCommandState: (state: CommandState | null) => void;
}

const AppContext = createContext<AppState | null>(null);

export const useAppState = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppState must be used within AppProvider");
  return ctx;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedRover, setSelectedRover] = useState<string | null>(null);
  const [telemetryData, setTelemetryData] = useState<TelemetryData | null>(null);
  const [roverStatus, setRoverStatus] = useState<RoverStatus | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [connectionState, setConnectionState] = useState<"connected" | "degraded" | "disconnected">("disconnected");
  const [commandState, setCommandState] = useState<CommandState | null>(null);

  return (
    <AppContext.Provider
      value={{
        selectedRover, setSelectedRover,
        telemetryData, setTelemetryData,
        roverStatus, setRoverStatus,
        alerts, setAlerts,
        connectionState, setConnectionState,
        commandState, setCommandState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
