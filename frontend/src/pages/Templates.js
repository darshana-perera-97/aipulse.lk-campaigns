import { useState } from "react";
import { QueryState, Segmented } from "../components/ui";
import { Icon } from "../components/ui/Icon";
import { useApi } from "../api/useApi";
import { TEMPLATE_TONES } from "../api/format";

function previewTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
}

export function Templates({ openCampaign }) {
  const [tag, setTag] = useState("All");
  const { data, loading, error } = useApi(tag === "All" ? "/api/templates" : `/api/templates?tag=${encodeURIComponent(tag)}`);
  const templates = data || [];

  return (
    <div className="page-shell">
      <QueryState loading={loading} error={error}>
        {data && (
          <>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Segmented options={["All", "Marketing", "Utility", "Sales"]} value={tag} onChange={setTag} />
              <button className="primary-btn">
                <Icon name="plus" size={15} />
                New template
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {templates.map((template) => (
                <article key={template.id} className="card group transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(28,30,33,0.06)]">
                  <div className="flex items-start justify-between">
                    <div className={`grid h-10 w-10 place-items-center rounded-2xl ${TEMPLATE_TONES[template.tone] || TEMPLATE_TONES.blue}`}>
                      <Icon name="message" size={18} />
                    </div>
                    <button className="icon-btn !h-8 !w-8">
                      <Icon name="dots" size={14} />
                    </button>
                  </div>
                  <div className="mt-5 flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-[#1c1e21]">{template.title}</h3>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${TEMPLATE_TONES[template.tone] || TEMPLATE_TONES.blue}`}>
                      {template.tag}
                    </span>
                  </div>
                  <div className="mt-4 rounded-2xl bg-[#f7f8fa] p-4">
                    <p className="text-[12px] leading-5 text-[#65676b]">{template.text}</p>
                    <p className="mt-3 text-[10px] text-[#8a8d91]">{previewTime(template.createdAt)}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[11px] text-[#8a8d91]">Used {template.usedCount} times</span>
                    <button onClick={openCampaign} className="text-[12px] font-semibold text-[#1877F2]">
                      Use template →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </QueryState>
    </div>
  );
}

export default Templates;
