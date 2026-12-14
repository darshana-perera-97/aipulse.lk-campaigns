import { useState } from "react";
import { Icon } from "../components/ui/Icon";
import { Segmented } from "../components/ui";
import { templates } from "../data/mock";

export function Templates({ openCampaign }) {
  const [tag, setTag] = useState("All");
  const filtered = tag === "All" ? templates : templates.filter((t) => t.tag === tag);
  return (
    <div className="page-shell">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Segmented options={["All", "Marketing", "Utility", "Sales"]} value={tag} onChange={setTag} />
        <button className="primary-btn">
          <Icon name="plus" size={15} />
          New template
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {filtered.map((t, i) => (
          <article key={t.title} className="card group transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(28,30,33,0.06)]">
            <div className="flex items-start justify-between">
              <div className={`grid h-10 w-10 place-items-center rounded-2xl ${t.color}`}>
                <Icon name="message" size={18} />
              </div>
              <button className="icon-btn !h-8 !w-8">
                <Icon name="dots" size={14} />
              </button>
            </div>
            <div className="mt-5 flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[#1c1e21]">{t.title}</h3>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${t.color}`}>{t.tag}</span>
            </div>
            <div className="mt-4 rounded-2xl bg-[#f7f8fa] p-4">
              <p className="text-[12px] leading-5 text-[#65676b]">{t.text}</p>
              <p className="mt-3 text-[10px] text-[#8a8d91]">10:42 AM</p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[11px] text-[#8a8d91]">Used {12 + i * 7} times</span>
              <button onClick={openCampaign} className="text-[12px] font-semibold text-[#1877F2]">
                Use template →
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Templates;
