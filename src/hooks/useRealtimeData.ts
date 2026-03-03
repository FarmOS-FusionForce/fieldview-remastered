import { useEffect } from "react";
import { ref, onValue, query, limitToLast, off } from "firebase/database";
import { db } from "@/lib/firebase";
import { useAppState } from "@/contexts/AppContext";

export const useRealtimeRover = () => {
  const { selectedRover, setRoverStatus, setTelemetryData, setAlerts, setConnectionState } = useAppState();

  useEffect(() => {
    if (!selectedRover) return;

    const roverRef = ref(db, `rovers/${selectedRover}`);
    const telemetryRef = ref(db, `telemetry/${selectedRover}/latest`);
    const alertsRef = query(ref(db, `alerts/${selectedRover}`), limitToLast(3));

    const roverUnsub = onValue(roverRef, (snap) => {
      if (snap.exists()) {
        const data = snap.val();
        const now = Date.now();
        const lastSeen = data.last_seen || 0;
        const diff = (now - lastSeen) / 1000;

        if (diff > 15) {
          setConnectionState("disconnected");
        } else if (diff > 5) {
          setConnectionState("degraded");
        } else {
          setConnectionState("connected");
        }
        setRoverStatus(data);
      }
    });

    const telUnsub = onValue(telemetryRef, (snap) => {
      if (snap.exists()) setTelemetryData(snap.val());
    });

    const alertUnsub = onValue(alertsRef, (snap) => {
      if (snap.exists()) {
        const data = snap.val();
        const alertList = Object.entries(data).map(([ts, val]: any) => ({
          ...val,
          timestamp: ts,
        }));
        setAlerts(alertList.reverse());
      }
    });

    return () => {
      off(roverRef);
      off(telemetryRef);
      off(ref(db, `alerts/${selectedRover}`));
    };
  }, [selectedRover]);
};
