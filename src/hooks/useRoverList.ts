import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "@/lib/firebase";

interface RoverInfo {
  id: string;
  farm_id: string;
  status: string;
  battery: number;
  mode: string;
}

export const useRoverList = () => {
  const [rovers, setRovers] = useState<RoverInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const roversRef = ref(db, "rovers");
    const unsub = onValue(roversRef, (snap) => {
      if (snap.exists()) {
        const data = snap.val();
        const list = Object.entries(data).map(([id, val]: any) => ({
          id,
          ...val,
        }));
        setRovers(list);
      } else {
        setRovers([]);
      }
      setLoading(false);
    });

    return () => unsub();
  }, []);

  return { rovers, loading };
};
