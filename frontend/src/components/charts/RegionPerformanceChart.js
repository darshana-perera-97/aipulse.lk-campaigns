import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FB_BLUE, chartTooltipStyle } from "../../constants/theme";
import { regionData } from "../../data/charts";

export function RegionPerformanceChart() {
  return (
    <div className="mt-4 h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={regionData} layout="vertical" margin={{ top: 4, right: 12, left: 8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 8" stroke="#eceef2" horizontal={false} />
          <XAxis type="number" tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="region" width={100} tick={{ fill: "#65676b", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={chartTooltipStyle} formatter={(value, name) => [value, name === "leads" ? "Leads" : "Read rate %"]} />
          <Bar dataKey="leads" name="leads" fill={FB_BLUE} radius={[0, 6, 6, 0]} maxBarSize={16} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RegionPerformanceChart;
