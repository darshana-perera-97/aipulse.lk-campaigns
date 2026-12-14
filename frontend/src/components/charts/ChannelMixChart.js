import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { chartTooltipStyle } from "../../constants/theme";
import { channelMixData } from "../../data/charts";

export function ChannelMixChart() {
  return (
    <div className="relative mt-2 h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={channelMixData} dataKey="value" nameKey="name" innerRadius={48} outerRadius={70} paddingAngle={3} stroke="none">
            {channelMixData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={chartTooltipStyle} formatter={(value, name) => [`${value}%`, name]} />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="text-center">
          <p className="text-xl font-semibold text-[#1c1e21]">4</p>
          <p className="text-[10px] text-[#8a8d91]">channels</p>
        </div>
      </div>
    </div>
  );
}

export default ChannelMixChart;
