import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FB_BLUE, FB_BLUE_SOFT, chartTooltipStyle } from "../../constants/theme";
import { activityData } from "../../data/charts";

export function EngagementChart() {
  return (
    <div className="mt-4 h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={activityData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 8" stroke="#eceef2" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={28} />
          <YAxis tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`} />
          <Tooltip
            contentStyle={chartTooltipStyle}
            formatter={(value, name) => [value.toLocaleString(), name === "read" ? "Read" : "Replied"]}
            labelStyle={{ color: "#1c1e21", fontWeight: 600 }}
          />
          <Legend
            verticalAlign="top"
            align="right"
            iconType="circle"
            iconSize={7}
            wrapperStyle={{ fontSize: 11, color: "#8a8d91", paddingBottom: 8 }}
            formatter={(value) => (value === "read" ? "Read" : "Replied")}
          />
          <Line type="monotone" dataKey="read" stroke={FB_BLUE} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          <Line type="monotone" dataKey="replied" stroke={FB_BLUE_SOFT} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EngagementChart;
