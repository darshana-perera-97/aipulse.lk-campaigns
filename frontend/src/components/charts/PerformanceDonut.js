import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { chartTooltipStyle } from "../../constants/theme";
import { performanceData } from "../../data/charts";

export function PerformanceDonut() {
  return (
    <div className="relative mx-auto my-2 h-44 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={performanceData} dataKey="value" nameKey="name" innerRadius={52} outerRadius={72} paddingAngle={2} stroke="none">
            {performanceData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={chartTooltipStyle}
            formatter={(value, name) => [value.toLocaleString(), name]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="text-center">
          <p className="text-2xl font-bold text-[#1c1e21]">82.6%</p>
          <p className="text-[10px] text-[#8a8d91]">read rate</p>
        </div>
      </div>
    </div>
  );
}

export default PerformanceDonut;
