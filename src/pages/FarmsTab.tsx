import React, { useEffect, useState } from "react";
import { ref, onValue, push, set } from "firebase/database";
import { db } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import { Sprout, Plus, MapPin, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface Farm {
  id: string;
  name: string;
  owner: string;
  location: { lat: number; lng: number };
  rovers?: Record<string, boolean>;
}

const FarmsTab: React.FC = () => {
  const { user } = useAuth();
  const [farms, setFarms] = useState<Farm[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newLat, setNewLat] = useState("");
  const [newLng, setNewLng] = useState("");

  useEffect(() => {
    if (!user) return;
    const farmsRef = ref(db, "farms");
    const unsub = onValue(farmsRef, (snap) => {
      if (snap.exists()) {
        const data = snap.val();
        const list = Object.entries(data)
          .map(([id, val]: any) => ({ id, ...val }))
          .filter((f: Farm) => f.owner === user.uid);
        setFarms(list);
      } else {
        setFarms([]);
      }
    });
    return () => unsub();
  }, [user]);

  const createFarm = async () => {
    if (!user || !newName.trim()) return;
    try {
      const farmRef = push(ref(db, "farms"));
      await set(farmRef, {
        name: newName.trim(),
        owner: user.uid,
        location: { lat: Number(newLat) || 0, lng: Number(newLng) || 0 },
        rovers: {},
      });
      toast.success("Farm created!");
      setNewName("");
      setNewLat("");
      setNewLng("");
      setShowCreate(false);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold font-mono">FARMS</h1>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="w-9 h-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <AnimatePresence>
        {showCreate && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-card border border-border rounded-xl p-4 space-y-3 overflow-hidden"
          >
            <input
              placeholder="Farm Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                placeholder="Latitude"
                value={newLat}
                onChange={(e) => setNewLat(e.target.value)}
                type="number"
                step="any"
                className="bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <input
                placeholder="Longitude"
                value={newLng}
                onChange={(e) => setNewLng(e.target.value)}
                type="number"
                step="any"
                className="bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <button
              onClick={createFarm}
              className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold"
            >
              Create Farm
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {farms.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground text-sm">
          <Sprout className="w-10 h-10 mb-3 opacity-40" />
          <p>No farms yet</p>
        </div>
      ) : (
        <div className="space-y-2">
          {farms.map((farm) => (
            <motion.div
              key={farm.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border rounded-xl p-4 card-glow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-sm">{farm.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <MapPin className="w-3 h-3" />
                    <span>{farm.location.lat.toFixed(4)}, {farm.location.lng.toFixed(4)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Bot className="w-3 h-3" />
                  <span>{farm.rovers ? Object.keys(farm.rovers).length : 0}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FarmsTab;
