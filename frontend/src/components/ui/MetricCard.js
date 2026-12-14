import { Icon } from "./Icon";

export function MetricCard({ label, value, change, icon }) {
  return (
    <div className="card !p-5">
      <div className="flex items-start justify-between">
        <div className="grid h-9 w-9 place-items-center rounded-2xl bg-[#E7F3FF] text-[#1877F2]">
          <Icon name={icon} size={16} />
        </div>
        <span className="rounded-full bg-[#E7F6ED] px-2 py-0.5 text-[11px] font-semibold text-[#31A24C]">{change}</span>
      </div>
      <p className="mt-5 text-[12px] font-medium text-[#8a8d91]">{label}</p>
      <p className="mt-1 text-[28px] font-semibold tracking-[-0.04em] text-[#1c1e21]">{value}</p>
    </div>
  );
}

export default MetricCard;
