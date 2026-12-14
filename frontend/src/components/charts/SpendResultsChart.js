import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FB_BLUE, FB_BLUE_WASH, chartTooltipStyle } from "../../constants/theme";
import { spendResultsData } from "../../data/charts";

export function SpendResultsChart() {
  return (
    <div className="mt-4 h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={spendResultsData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 8" stroke="#eceef2" vertical={false} />
          <XAxis dataKey="week" tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis yAxisId="left" tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis yAxisId="right" orientation="right" tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={chartTooltipStyle} />
          <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 11, color: "#8a8d91" }} />
          <Bar yAxisId="left" dataKey="spend" name="Spend ($)" fill={FB_BLUE_WASH} radius={[6, 6, 0, 0]} maxBarSize={28} />
          <Line yAxisId="right" type="monotone" dataKey="leads" name="Leads" stroke={FB_BLUE} strokeWidth={2.5} dot={{ r: 3, fill: "#fff", stroke: FB_BLUE, strokeWidth: 2 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendResultsChart;
