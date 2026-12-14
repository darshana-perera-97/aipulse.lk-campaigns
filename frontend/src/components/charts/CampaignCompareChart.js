import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FB_BLUE, FB_BLUE_LIGHT, FB_BLUE_SOFT, chartTooltipStyle } from "../../constants/theme";
import { campaignCompareData } from "../../data/charts";

export function CampaignCompareChart() {
  return (
    <div className="mt-4 h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={campaignCompareData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 8" stroke="#eceef2" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={chartTooltipStyle} />
          <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 11, color: "#8a8d91" }} />
          <Bar dataKey="sent" name="Sent" fill={FB_BLUE} radius={[4, 4, 0, 0]} maxBarSize={18} />
          <Bar dataKey="read" name="Read" fill={FB_BLUE_LIGHT} radius={[4, 4, 0, 0]} maxBarSize={18} />
          <Bar dataKey="replied" name="Replied" fill={FB_BLUE_SOFT} radius={[4, 4, 0, 0]} maxBarSize={18} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CampaignCompareChart;
