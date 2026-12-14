import { useMemo, useState } from "react";
import { Icon } from "../components/ui/Icon";
import { Segmented, KpiStrip, Status, QueryState } from "../components/ui";
import { useApi } from "../api/useApi";
import { campaignStat } from "../api/format";

export function Campaigns({ openCampaign }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const { result, data, loading, error } = useApi("/api/campaigns");
  const campaigns = data || [];
  const filtered = useMemo(
    () =>
      campaigns.filter((c) => {
        const matchesQuery = c.name.toLowerCase().includes(query.toLowerCase());
        const matchesStatus = statusFilter === "All" || c.status === statusFilter;
        return matchesQuery && matchesStatus;
      }),
    [campaigns, query, statusFilter]
  );

  return (
    <div className="page-shell">
      <QueryState loading={loading} error={error}>
        {data && (
          <>
            <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative max-w-sm flex-1">
                <Icon name="search" size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a8d91]" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search campaigns..." className="input !pl-10" />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Segmented options={["All", "Active", "Scheduled", "Paused"]} value={statusFilter} onChange={setStatusFilter} />
                <button onClick={openCampaign} className="primary-btn">
                  <Icon name="plus" size={16} />
                  Create campaign
                </button>
              </div>
            </div>
            <KpiStrip items={result?.kpis || []} />
            <section className="card mt-4 !p-0 overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#eceef2] p-5">
                <div>
                  <h2 className="section-title">All campaigns</h2>
                  <p className="section-subtitle">{filtered.length} campaigns shown</p>
                </div>
                <button className="select-btn">
                  <Icon name="filter" size={13} /> Filter
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-[760px] w-full text-left">
                  <thead>
                    <tr className="bg-[#f7f8fa] text-[11px] font-medium text-[#8a8d91]">
                      <th className="px-5 py-3">Campaign</th>
                      <th>Sent</th>
                      <th>Delivered</th>
                      <th>Read rate</th>
                      <th>Status</th>
                      <th>Run date</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((c) => (
                      <tr key={c.id || c.name} className="border-t border-[#eceef2] hover:bg-[#f7f8fa]">
                        <td className="px-5 py-4">
                          <p className="text-xs font-semibold text-[#1c1e21]">{c.name}</p>
                          <p className="mt-1 text-[10px] text-[#8a8d91]">
                            {c.segment}
                            {c.media?.originalName ? ` · ${c.media.originalName}` : ""}
                          </p>
                        </td>
                        <td className="text-xs text-[#65676b]">{campaignStat(c, "sent")}</td>
                        <td className="text-xs text-[#65676b]">{campaignStat(c, "delivered", { percent: true })}</td>
                        <td className="text-xs font-semibold text-[#1c1e21]">{campaignStat(c, "read", { percent: true })}</td>
                        <td>
                          <Status value={c.status} />
                        </td>
                        <td className="text-xs text-[#65676b]">{c.time || "—"}</td>
                        <td>
                          <button>
                            <Icon name="dots" size={15} className="text-[#8a8d91]" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </QueryState>
    </div>
  );
}

export default Campaigns;
