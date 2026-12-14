export function KpiStrip({ items }) {
  return (
    <div className="kpi-strip">
      {items.map((item) => (
        <div key={item.label} className="kpi-cell">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12px] font-medium text-[#8a8d91]">{item.label}</p>
            <span className="text-[11px] font-semibold text-[#31A24C]">{item.change}</span>
          </div>
          <p className="mt-3 text-[28px] font-semibold tracking-[-0.04em] text-[#1c1e21]">{item.value}</p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-[#f0f2f5]">
            <div className="h-full rounded-full bg-[#1877F2]" style={{ width: item.bar }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default KpiStrip;
