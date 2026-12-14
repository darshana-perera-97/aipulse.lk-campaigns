import { useMemo, useState } from "react";
import { Segmented, KpiStrip, QueryState } from "../components/ui";
import { Icon } from "../components/ui/Icon";
import { Status } from "../components/ui/Status";
import {
  ActivityChart,
  PerformanceDonut,
  CampaignCompareChart,
  ChannelMixChart,
  ConversionFunnelChart,
  RegionPerformanceChart,
  QualityRadarChart,
  AudienceGrowthChart,
  SpendResultsChart,
  LeadSourcesChart,
  SendTimeHeatmap,
  EngagementChart,
} from "../components/charts";
import { useApi } from "../api/useApi";
import { campaignStat, sliceByRange } from "../api/format";

export function Dashboard({ setPage, openCampaign }) {
  const [range, setRange] = useState("14d");
  const [metric, setMetric] = useState("Sent");
  const { data, loading, error } = useApi("/api/analytics/dashboard");
  const activity = useMemo(() => sliceByRange(data?.activity, range), [data, range]);
  const readRate = data?.kpis?.readRate != null ? `${data.kpis.readRate}%` : "—";

  return (
    <div className="page-shell">
      <QueryState loading={loading} error={error}>
        {data && (
          <>
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[13px] text-[#8a8d91]">Counts from your WhatsApp campaigns, contacts, and lead searches.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Segmented options={["7d", "14d", "30d"]} value={range} onChange={setRange} />
                <button onClick={openCampaign} className="primary-btn hidden sm:inline-flex">
                  <Icon name="plus" size={15} />
                  Create campaign
                </button>
              </div>
            </div>

            <KpiStrip items={data.dashboardKpis || []} />

            <div className="mt-4 grid gap-4 xl:grid-cols-12">
              <section className="card xl:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="section-title">Message activity</h2>
                    <p className="section-subtitle">Trend for the selected period</p>
                  </div>
                  <Segmented options={["Sent", "Read", "Replied"]} value={metric} onChange={setMetric} />
                </div>
                <ActivityChart metric={metric} data={activity} />
              </section>
              <section className="card xl:col-span-4">
                <div>
                  <h2 className="section-title">Delivery funnel</h2>
                  <p className="section-subtitle">Campaign performance</p>
                </div>
                <PerformanceDonut data={data.performance} readRate={readRate} />
                <div className="space-y-3">
                  {(data.performance || []).map((item) => (
                    <div key={item.name} className="flex items-center text-[12px]">
                      <span className="mr-2 h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[#65676b]">{item.name}</span>
                      <span className="ml-auto font-semibold text-[#1c1e21]">{item.value.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-4 grid gap-4 xl:grid-cols-12">
              <section className="card xl:col-span-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="section-title">Campaign comparison</h2>
                    <p className="section-subtitle">Sent vs read vs replied by campaign</p>
                  </div>
                </div>
                <CampaignCompareChart data={data.campaignCompare} />
              </section>
              <section className="card xl:col-span-4">
                <div>
                  <h2 className="section-title">Channel mix</h2>
                  <p className="section-subtitle">Share of outreach by channel</p>
                </div>
                <ChannelMixChart data={data.channelMix} />
                <div className="mt-2 space-y-2.5">
                  {(data.channelMix || []).map((item) => (
                    <div key={item.name} className="flex items-center text-[12px]">
                      <span className="mr-2 h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[#65676b]">{item.name}</span>
                      <span className="ml-auto font-semibold text-[#1c1e21]">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-4 grid gap-4 xl:grid-cols-12">
              <section className="card xl:col-span-4">
                <div>
                  <h2 className="section-title">Conversion path</h2>
                  <p className="section-subtitle">From impression to conversion</p>
                </div>
                <ConversionFunnelChart data={data.funnel} />
              </section>
              <section className="card xl:col-span-5">
                <div>
                  <h2 className="section-title">Region performance</h2>
                  <p className="section-subtitle">Leads by geography</p>
                </div>
                <RegionPerformanceChart data={data.regions} />
              </section>
              <section className="card xl:col-span-3">
                <div>
                  <h2 className="section-title">Quality radar</h2>
                  <p className="section-subtitle">Engagement health scores</p>
                </div>
                <QualityRadarChart data={data.qualityRadar} />
              </section>
            </div>

            <div className="mt-4 grid gap-4 xl:grid-cols-12">
              <section className="card xl:col-span-6">
                <div>
                  <h2 className="section-title">Audience growth</h2>
                  <p className="section-subtitle">Contacts vs verified numbers</p>
                </div>
                <AudienceGrowthChart data={data.audienceGrowth} />
              </section>
              <section className="card xl:col-span-6">
                <div>
                  <h2 className="section-title">Sends vs leads</h2>
                  <p className="section-subtitle">Weekly messages sent against new contacts</p>
                </div>
                <SpendResultsChart data={data.spendResults} />
              </section>
            </div>

            <div className="mt-4 grid gap-4 xl:grid-cols-12">
              <section className="card !p-0 overflow-hidden xl:col-span-7">
                <div className="flex items-center justify-between px-6 py-5">
                  <div>
                    <h2 className="section-title">Active campaigns</h2>
                    <p className="section-subtitle">Your most recent outreach</p>
                  </div>
                  <button onClick={() => setPage("Campaigns")} className="select-btn">
                    View all <Icon name="arrow" size={12} />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-[620px] w-full text-left">
                    <thead>
                      <tr className="border-y border-[#eceef2] bg-[#f7f8fa] text-[11px] font-medium tracking-[-0.01em] text-[#8a8d91]">
                        <th className="px-5 py-3">Campaign</th>
                        <th>Sent</th>
                        <th>Read</th>
                        <th>Status</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {(data.recentCampaigns || []).map((c) => (
                        <tr key={c.id || c.name} className="border-b border-[#eceef2] last:border-0">
                          <td className="px-5 py-3.5">
                            <p className="text-xs font-semibold text-[#1c1e21]">{c.name}</p>
                            <p className="mt-1 text-[10px] text-[#8a8d91]">{c.segment}</p>
                          </td>
                          <td className="text-xs text-[#65676b]">{campaignStat(c, "sent")}</td>
                          <td className="text-xs font-medium text-[#1c1e21]">{campaignStat(c, "read", { percent: true })}</td>
                          <td>
                            <Status value={c.status} />
                          </td>
                          <td>
                            <Icon name="dots" size={15} className="text-[#8a8d91]" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
              <section className="card xl:col-span-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="section-title">Lead sources</h2>
                    <p className="section-subtitle">Where your leads come from</p>
                  </div>
                  <button className="icon-btn !h-8 !w-8">
                    <Icon name="dots" size={14} />
                  </button>
                </div>
                <LeadSourcesChart data={data.leadSourceBars} />
                <div className="mt-3 space-y-3">
                  {(data.leadSources || []).map((item) => (
                    <div key={item.name} className="flex items-center text-xs">
                      <span className="font-medium text-[#65676b]">{item.name}</span>
                      <span className="ml-auto text-[#8a8d91]">{item.value.toLocaleString()}</span>
                      <span className="ml-3 w-9 text-right font-semibold text-[#1c1e21]">{item.pct}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-4 grid gap-4 xl:grid-cols-12">
              <section className="card xl:col-span-5">
                <div>
                  <h2 className="section-title">Best time to send</h2>
                  <p className="section-subtitle">Reply intensity by day and hour</p>
                </div>
                <SendTimeHeatmap data={data.sendTimeHeatmap} />
                <div className="mt-5 rounded-2xl bg-[#E7F3FF] p-3 text-[12px] text-[#1877F2]">
                  <b>Best window:</b> {data.bestSendWindow}
                </div>
              </section>
              <section className="card xl:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="section-title">Engagement dual view</h2>
                    <p className="section-subtitle">Read and reply trends side by side</p>
                  </div>
                </div>
                <EngagementChart data={activity} />
              </section>
            </div>
          </>
        )}
      </QueryState>
    </div>
  );
}

export default Dashboard;
