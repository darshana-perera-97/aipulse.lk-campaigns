import { useState } from "react";
import { Segmented, KpiStrip, QueryState } from "../components/ui";
import { EngagementChart, SendTimeHeatmap } from "../components/charts";
import { useApi } from "../api/useApi";

export function Analytics() {
  const [range, setRange] = useState("14d");
  const { data, loading, error } = useApi(`/api/analytics?range=${range}`);

  return (
    <div className="page-shell">
      <QueryState loading={loading} error={error}>
        {data && (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13px] text-[#8a8d91]">Engagement and conversion trends</p>
              <Segmented options={["7d", "14d", "30d"]} value={range} onChange={setRange} />
            </div>
            <KpiStrip items={data.analyticsKpis || []} />
            <div className="mt-4 grid gap-4 xl:grid-cols-12">
              <section className="card xl:col-span-8">
                <div>
                  <h2 className="section-title">Engagement overview</h2>
                  <p className="section-subtitle">Daily message engagement</p>
                </div>
                <EngagementChart data={data.activity} />
              </section>
              <section className="card xl:col-span-4">
                <h2 className="section-title">Best time to send</h2>
                <p className="section-subtitle">Based on reply activity</p>
                <SendTimeHeatmap data={data.sendTimeHeatmap} />
                <div className="mt-5 rounded-2xl bg-[#E7F3FF] p-3 text-[12px] text-[#1877F2]">
                  <b>Best window:</b> {data.bestSendWindow}
                </div>
              </section>
            </div>
          </>
        )}
      </QueryState>
    </div>
  );
}

export default Analytics;
