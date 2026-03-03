import React from "react";
import { useRoverList } from "@/hooks/useRoverList";
import { useAppState } from "@/contexts/AppContext";
import { ChevronDown, Bot } from "lucide-react";

const RoverSelector: React.FC = () => {
  const { rovers } = useRoverList();
  const { selectedRover, setSelectedRover } = useAppState();

  return (
    <div className="relative">
      <select
        value={selectedRover || ""}
        onChange={(e) => setSelectedRover(e.target.value || null)}
        className="w-full appearance-none bg-card border border-border rounded-xl px-4 py-3 pr-10 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
      >
        <option value="">Select Rover</option>
        {rovers.map((r) => (
          <option key={r.id} value={r.id}>
            {r.id} — {r.status}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
    </div>
  );
};

export default RoverSelector;
