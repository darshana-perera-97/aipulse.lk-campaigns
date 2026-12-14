import { useState } from "react";
import { Icon } from "../components/ui/Icon";
import { Segmented, KpiStrip, Status } from "../components/ui";
import { campaigns } from "../data/mock";

export function Campaigns({ openCampaign }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const filtered = campaigns.filter((c) => {
    const matchesQuery = c.name.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    return matchesQuery && matchesStatus;
  });
  return (
    <div className="page-shell">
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
      <KpiStrip
        items={[
          { label: "All campaigns", value: "24", change: "+3", bar: "70%" },
          { label: "Messages sent", value: "18,429", change: "+12%", bar: "78%" },
          { label: "Avg. read rate", value: "82.6%", change: "+5%", bar: "83%" },
          { label: "Active now", value: "4", change: "Live", bar: "40%" },
        ]}
      />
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
                <tr key={c.name} className="border-t border-[#eceef2] hover:bg-[#f7f8fa]">
                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-[#1c1e21]">{c.name}</p>
                    <p className="mt-1 text-[10px] text-[#8a8d91]">{c.segment}</p>
                  </td>
                  <td className="text-xs text-[#65676b]">{c.sent}</td>
                  <td className="text-xs text-[#65676b]">{c.delivered}</td>
                  <td className="text-xs font-semibold text-[#1c1e21]">{c.read}</td>
                  <td>
                    <Status value={c.status} />
                  </td>
                  <td className="text-xs text-[#65676b]">{c.time}</td>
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
    </div>
  );
}

export default Campaigns;
