import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FB_BLUE, FB_BLUE_LIGHT, chartTooltipStyle } from "../../constants/theme";
import { audienceGrowthData } from "../../data/charts";

export function AudienceGrowthChart() {
  return (
    <div className="mt-4 h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={audienceGrowthData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="contactsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={FB_BLUE} stopOpacity={0.2} />
              <stop offset="100%" stopColor={FB_BLUE} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="verifiedFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={FB_BLUE_LIGHT} stopOpacity={0.18} />
              <stop offset="100%" stopColor={FB_BLUE_LIGHT} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 8" stroke="#eceef2" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#8a8d91", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={chartTooltipStyle} />
          <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 11, color: "#8a8d91" }} />
          <Area type="monotone" dataKey="contacts" name="Contacts" stroke={FB_BLUE} strokeWidth={2} fill="url(#contactsFill)" />
          <Area type="monotone" dataKey="verified" name="Verified" stroke={FB_BLUE_LIGHT} strokeWidth={2} fill="url(#verifiedFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AudienceGrowthChart;
