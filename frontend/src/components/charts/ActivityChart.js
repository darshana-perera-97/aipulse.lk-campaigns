import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FB_BLUE, chartTooltipStyle } from "../../constants/theme";
import { activityData } from "../../data/charts";

export function ActivityChart({ metric = "Sent" }) {
  const key = metric === "Sent" ? "sent" : metric === "Read" ? "read" : "replied";
  const label = metric === "Sent" ? "Messages sent" : metric;
  return (
    <div className="mt-4 h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={activityData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="sentFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={FB_BLUE} stopOpacity={0.18} />
              <stop offset="100%" stopColor={FB_BLUE} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 8" stroke="#eceef2" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={28} />
          <YAxis tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(v >= 1000 ? 1 : 0)}k`} />
          <Tooltip
            contentStyle={chartTooltipStyle}
            formatter={(value) => [value.toLocaleString(), label]}
            labelStyle={{ color: "#1c1e21", fontWeight: 600 }}
          />
          <Area type="monotone" dataKey={key} stroke={FB_BLUE} strokeWidth={2} fill="url(#sentFill)" dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ActivityChart;
