import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";
import { FB_BLUE, chartTooltipStyle } from "../../constants/theme";
import { qualityRadarData } from "../../data/charts";

export function QualityRadarChart() {
  return (
    <div className="mt-2 h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={qualityRadarData} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="#eceef2" />
          <PolarAngleAxis dataKey="metric" tick={{ fill: "#65676b", fontSize: 11 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar name="Score" dataKey="score" stroke={FB_BLUE} fill={FB_BLUE} fillOpacity={0.2} strokeWidth={2} />
          <Tooltip contentStyle={chartTooltipStyle} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default QualityRadarChart;
