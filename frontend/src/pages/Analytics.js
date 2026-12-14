import { useState } from "react";
import { Segmented, KpiStrip } from "../components/ui";
import { EngagementChart, SendTimeHeatmap } from "../components/charts";

export function Analytics() {
  const [range, setRange] = useState("14d");
  return (
    <div className="page-shell">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-[#8a8d91]">Engagement and conversion trends</p>
        <Segmented options={["7d", "14d", "30d"]} value={range} onChange={setRange} />
      </div>
      <KpiStrip
        items={[
          { label: "Delivery rate", value: "97.5%", change: "+2.1%", bar: "97%" },
          { label: "Read rate", value: "82.6%", change: "+5.2%", bar: "83%" },
          { label: "Reply rate", value: "18.9%", change: "+3.8%", bar: "40%" },
          { label: "Conversion rate", value: "6.4%", change: "+1.4%", bar: "28%" },
        ]}
      />
      <div className="mt-4 grid gap-4 xl:grid-cols-12">
        <section className="card xl:col-span-8">
          <div>
            <h2 className="section-title">Engagement overview</h2>
            <p className="section-subtitle">Daily message engagement</p>
          </div>
          <EngagementChart />
        </section>
        <section className="card xl:col-span-4">
          <h2 className="section-title">Best time to send</h2>
          <p className="section-subtitle">Based on reply activity</p>
          <SendTimeHeatmap />
          <div className="mt-5 rounded-2xl bg-[#E7F3FF] p-3 text-[12px] text-[#1877F2]">
            <b>Best window:</b> Wednesday, 10–11 AM
          </div>
        </section>
      </div>
    </div>
  );
}

export default Analytics;
