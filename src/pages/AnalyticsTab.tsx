import React, { useEffect, useState } from "react";
import { ref, query, orderByKey, limitToLast, get } from "firebase/database";
import { db } from "@/lib/firebase";
import { useAppState } from "@/contexts/AppContext";
import { BarChart3, Gauge } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";

type Filter = "today" | "7d" | "30d";

const AnalyticsTab: React.FC = () => {
  const { selectedRover } = useAppState();
  const [filter, setFilter] = useState<Filter>("today");
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedRover) return;
    setLoading(true);

    const limit = filter === "today" ? 48 : filter === "7d" ? 168 : 720;
    const histRef = query(
      ref(db, `telemetry/${selectedRover}/history`),
      orderByKey(),
      limitToLast(limit)
    );

    get(histRef).then((snap) => {
      if (snap.exists()) {
        const raw = snap.val();
        const arr = Object.entries(raw).map(([ts, val]: any) => ({
          time: new Date(Number(ts)).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          ...val,
        }));
        setData(arr);
      } else {
        setData([]);
      }
      setLoading(false);
    });
  }, [selectedRover, filter]);

  if (!selectedRover) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-muted-foreground text-sm">
        <BarChart3 className="w-10 h-10 mb-3 opacity-40" />
        Select a rover from the Home tab
      </div>
    );
  }

  const filters: { label: string; value: Filter }[] = [
    { label: "Today", value: "today" },
    { label: "7 Days", value: "7d" },
    { label: "30 Days", value: "30d" },
  ];

  const ChartCard = ({ title, dataKey, color }: { title: string; dataKey: string; color: string }) => (
    <div className="bg-card rounded-xl border border-border p-4">
      <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-3">{title}</h3>
      <div className="h-44">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: 12,
                  color: "hsl(var(--foreground))",
                }}
              />
              <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-muted-foreground text-xs">
            {loading ? "Loading..." : "No data"}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold font-mono">ANALYTICS</h1>

      <div className="flex gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition ${
              filter === f.value
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-3 pb-4">
        <ChartCard title="Battery Over Time" dataKey="battery" color="hsl(142, 60%, 45%)" />
        <ChartCard title="Temperature Over Time" dataKey="temperature" color="hsl(38, 90%, 55%)" />
        <ChartCard title="Humidity Over Time" dataKey="humidity" color="hsl(200, 70%, 50%)" />
      </div>
    </div>
  );
};

export default AnalyticsTab;
