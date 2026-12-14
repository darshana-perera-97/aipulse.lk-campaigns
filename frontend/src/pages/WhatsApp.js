import { useState } from "react";
import { Icon } from "../components/ui/Icon";

export function WhatsApp() {
  const [connected, setConnected] = useState(true);
  return (
    <div className="page-shell">
      <div className="grid gap-4 xl:grid-cols-[1.25fr_.75fr]">
        <section className="card">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-lg bg-[#E7F3FF] text-[#1877F2]">
                <Icon name="message" size={26} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold">Ad account</h2>
                  {connected && <span className="rounded-full bg-[#E7F6ED] px-2 py-1 text-[9px] font-bold text-[#31A24C]">Connected</span>}
                </div>
                <p className="mt-1 text-xs text-[#65676b]">+1 (415) 555-0198</p>
              </div>
            </div>
            <button onClick={() => setConnected(!connected)} className="secondary-btn">
              {connected ? "Disconnect" : "Connect account"}
            </button>
          </div>
          <div className="mt-7 grid gap-3 border-t border-[#eceef2] pt-5 sm:grid-cols-3">
            {[
              ["Quality rating", "High"],
              ["Daily limit", "10,000"],
              ["Used today", "2,480"],
            ].map(([l, v]) => (
              <div key={l} className="rounded-md bg-[#f7f8fa] p-4">
                <p className="text-[10px] text-[#8a8d91]">{l}</p>
                <p className="mt-1 text-sm font-bold text-[#1c1e21]">{v}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="card">
          <h2 className="section-title">Account health</h2>
          <div className="mt-5 flex items-center gap-5">
            <div className="grid h-20 w-20 place-items-center rounded-full border-[7px] border-[#1877F2]">
              <span className="text-lg font-bold">92</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1c1e21]">Excellent</p>
              <p className="mt-1 text-xs leading-5 text-[#65676b]">Your account is in great standing.</p>
            </div>
          </div>
        </section>
      </div>
      <section className="card mt-4">
        <h2 className="section-title">WhatsApp Business settings</h2>
        <p className="section-subtitle">Manage your sender profile and messaging preferences</p>
        <div className="mt-5 divide-y divide-slate-100">
          {[
            ["Business profile", "Name, description, address and website", "briefcase"],
            ["Message limits", "View limits and request an increase", "chart"],
            ["Webhook settings", "Configure message status events", "link"],
            ["Reconnect number", "Refresh your WhatsApp connection", "refresh"],
          ].map(([a, b, c]) => (
            <button key={a} className="flex w-full items-center gap-4 py-4 text-left">
              <div className="grid h-9 w-9 place-items-center rounded-md bg-[#f7f8fa] text-[#65676b]">
                <Icon name={c} size={16} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1c1e21]">{a}</p>
                <p className="mt-1 text-[10px] text-[#8a8d91]">{b}</p>
              </div>
              <Icon name="chevron" size={14} className="ml-auto text-[#8a8d91]" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export default WhatsApp;
