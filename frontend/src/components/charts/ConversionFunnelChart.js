import { conversionFunnelData } from "../../data/charts";

export function ConversionFunnelChart() {
  const max = conversionFunnelData[0].value;
  return (
    <div className="mt-5 space-y-3">
      {conversionFunnelData.map((item) => (
        <div key={item.stage}>
          <div className="mb-1.5 flex items-center justify-between text-[12px]">
            <span className="font-medium text-[#65676b]">{item.stage}</span>
            <span className="font-semibold text-[#1c1e21]">{item.value.toLocaleString()}</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#f0f2f5]">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${Math.max(8, (item.value / max) * 100)}%`, backgroundColor: item.fill }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default ConversionFunnelChart;
