import { sendTimeHeatmap } from "../../data/charts";

export function SendTimeHeatmap() {
  const hours = ["8am", "10am", "12pm", "2pm", "4pm"];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <div className="mt-5">
      <div className="mb-2 grid grid-cols-[36px_repeat(7,minmax(0,1fr))] gap-2">
        <div />
        {days.map((d) => (
          <div key={d} className="text-center text-[9px] text-[#8a8d91]">
            {d}
          </div>
        ))}
      </div>
      <div className="space-y-2">
        {sendTimeHeatmap.map((row, rowIndex) => (
          <div key={hours[rowIndex]} className="grid grid-cols-[36px_repeat(7,minmax(0,1fr))] gap-2">
            <div className="flex items-center text-[9px] text-[#8a8d91]">{hours[rowIndex]}</div>
            {row.map((intensity, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                title={`${days[colIndex]} ${hours[rowIndex]} · ${Math.round(intensity * 100)}% activity`}
                className="aspect-square rounded-md transition hover:ring-2 hover:ring-[#1877F2]/40"
                style={{ backgroundColor: `rgba(24,119,242,${0.12 + intensity * 0.78})` }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SendTimeHeatmap;
