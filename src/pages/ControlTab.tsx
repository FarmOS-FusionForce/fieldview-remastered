import React, { useState, useCallback, useRef } from "react";
import { ref, set } from "firebase/database";
import { db } from "@/lib/firebase";
import { useAppState } from "@/contexts/AppContext";
import { useRealtimeRover } from "@/hooks/useRealtimeData";
import ConnectionBadge from "@/components/ConnectionBadge";
import {
  ArrowUp, ArrowDown, ArrowLeft, ArrowRight,
  OctagonX, Camera, Gauge
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const ControlTab: React.FC = () => {
  useRealtimeRover();
  const { selectedRover, roverStatus, commandState, connectionState, setCommandState } = useAppState();
  const [speed, setSpeed] = useState(2);
  const lastCommandTime = useRef(0);

  const sendCommand = useCallback(
    async (type: string, payload: object) => {
      if (!selectedRover) return;
      const now = Date.now();
      if (now - lastCommandTime.current < 200) return; // debounce
      lastCommandTime.current = now;

      const command = {
        type,
        payload,
        timestamp: now,
        status: "PENDING" as const,
      };

      try {
        await set(ref(db, `commands/${selectedRover}/current`), command);
        setCommandState(command);
      } catch (err: any) {
        toast.error("Command failed");
      }
    },
    [selectedRover, setCommandState]
  );

  const move = (direction: string) => sendCommand("MOVE", { direction, speed });
  const stop = () => sendCommand("STOP", { speed: 0 });
  const toggleMode = () => {
    if (!roverStatus) return;
    const newMode = roverStatus.mode === "AUTO" ? "MANUAL" : "AUTO";
    sendCommand("SET_MODE", { mode: newMode });
  };

  if (!selectedRover) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-muted-foreground text-sm">
        <Gauge className="w-10 h-10 mb-3 opacity-40" />
        Select a rover from the Home tab
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold font-mono">CONTROL</h1>
        <ConnectionBadge state={connectionState} />
      </div>

      {/* Camera placeholder */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="h-44 grid-bg flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <Camera className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="text-xs">Camera Feed</p>
            <p className="text-[10px] opacity-50">WebSocket Ready</p>
          </div>
        </div>
      </div>

      {/* Mode toggle */}
      <button
        onClick={toggleMode}
        className={`w-full py-3 rounded-xl font-mono font-bold text-sm border transition ${
          roverStatus?.mode === "AUTO"
            ? "bg-primary/10 border-primary/30 text-primary"
            : "bg-status-warning/10 border-status-warning/30 text-status-warning"
        }`}
      >
        MODE: {roverStatus?.mode ?? "--"}
      </button>

      {/* D-Pad */}
      <div className="flex flex-col items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onPointerDown={() => move("FORWARD")}
          className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center border border-border active:bg-primary/20 transition"
        >
          <ArrowUp className="w-6 h-6" />
        </motion.button>
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onPointerDown={() => move("LEFT")}
            className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center border border-border active:bg-primary/20 transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onPointerDown={stop}
            className="w-16 h-16 bg-destructive/20 rounded-xl flex items-center justify-center border border-destructive/40 active:bg-destructive/40 transition"
          >
            <OctagonX className="w-6 h-6 text-destructive" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onPointerDown={() => move("RIGHT")}
            className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center border border-border active:bg-primary/20 transition"
          >
            <ArrowRight className="w-6 h-6" />
          </motion.button>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onPointerDown={() => move("BACKWARD")}
          className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center border border-border active:bg-primary/20 transition"
        >
          <ArrowDown className="w-6 h-6" />
        </motion.button>
      </div>

      {/* Speed slider */}
      <div className="bg-card rounded-xl border border-border p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Speed</span>
          <span className="font-mono text-sm font-bold">{speed}</span>
        </div>
        <input
          type="range"
          min={1}
          max={5}
          step={1}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-full accent-primary"
        />
      </div>

      {/* Command status */}
      {commandState && (
        <div className="bg-card rounded-xl border border-border p-3 text-center">
          <p className="text-xs text-muted-foreground">Last Command</p>
          <p className="font-mono text-sm font-medium">
            {commandState.type} — <span className={
              commandState.status === "EXECUTED" ? "text-status-online" :
              commandState.status === "FAILED" ? "text-status-offline" :
              "text-status-warning"
            }>{commandState.status}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default ControlTab;
