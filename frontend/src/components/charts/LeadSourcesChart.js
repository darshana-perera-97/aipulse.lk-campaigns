import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FB_BLUE, FB_BLUE_WASH, FB_GRAY, chartTooltipStyle } from "../../constants/theme";
import { leadSourceBars } from "../../data/charts";

export function LeadSourcesChart() {
  const peak = Math.max(...leadSourceBars.map((d) => d.leads));
  return (
    <div className="mt-4 h-[140px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={leadSourceBars} margin={{ top: 4, right: 0, left: -24, bottom: 0 }}>
          <XAxis dataKey="day" tick={{ fill: FB_GRAY, fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip contentStyle={chartTooltipStyle} formatter={(value) => [value, "Leads"]} cursor={{ fill: FB_BLUE_WASH }} />
          <Bar dataKey="leads" radius={[4, 4, 0, 0]} maxBarSize={28}>
            {leadSourceBars.map((entry) => (
              <Cell key={entry.day} fill={entry.leads === peak ? FB_BLUE : FB_BLUE_WASH} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default LeadSourcesChart;
