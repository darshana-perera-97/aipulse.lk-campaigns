import { useEffect, useState } from "react";
import { Icon } from "../components/ui/Icon";
import { QueryState } from "../components/ui";
import { api } from "../api/client";
import { useApi } from "../api/useApi";
import { formatCount, healthCopy } from "../api/format";

const STATUS_COPY = {
  disconnected: "Not connected",
  initializing: "Starting WhatsApp",
  qr: "Scan the QR code",
  ready: "Connected",
  error: "Connection error",
};

export function WhatsApp() {
  const { data, loading, error } = useApi("/api/settings/whatsapp");
  const [session, setSession] = useState(null);
  const [pending, setPending] = useState(false);
  const [saveError, setSaveError] = useState("");
  const health = healthCopy(data?.healthScore);
  const liveStatus = session?.status || "disconnected";
  const connected = liveStatus === "ready";

  useEffect(() => {
    let stop = false;

    const load = async () => {
      try {
        const payload = await api("/api/whatsapp/status");
        if (!stop) {
          setSession(payload.data);
          setSaveError("");
        }
      } catch (err) {
        if (!stop) setSaveError(err.message || "Could not read WhatsApp status");
      }
    };

    load();
    const timer = setInterval(load, 2000);
    return () => {
      stop = true;
      clearInterval(timer);
    };
  }, []);

  const cancelOrDisconnect = connected || liveStatus === "qr";

  const toggleConnection = async () => {
    setPending(true);
    setSaveError("");
    try {
      const payload = await api(cancelOrDisconnect ? "/api/whatsapp/logout" : "/api/whatsapp/session", {
        method: "POST",
      });
      setSession(payload.data);
    } catch (err) {
      setSaveError(err.message || "Could not update WhatsApp");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="page-shell">
      <QueryState loading={loading} error={error}>
        {data && (
          <>
            <div className="grid gap-4 xl:grid-cols-[1.25fr_.75fr]">
              <section className="card">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="grid h-14 w-14 place-items-center rounded-lg bg-[#E7F3FF] text-[#1877F2]">
                      <Icon name="message" size={26} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-base font-bold">WhatsApp</h2>
                        <span
                          className={`rounded-full px-2 py-1 text-[9px] font-bold ${
                            connected ? "bg-[#E7F6ED] text-[#31A24C]" : "bg-[#f0f2f5] text-[#65676b]"
                          }`}
                        >
                          {STATUS_COPY[liveStatus] || liveStatus}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#65676b]">
                        {connected ? session?.phone || data.phone : "Link this workspace by scanning a QR code"}
                      </p>
                    </div>
                  </div>
                  <button onClick={toggleConnection} disabled={pending || liveStatus === "initializing"} className="secondary-btn">
                    {connected ? "Disconnect" : liveStatus === "qr" ? "Cancel link" : pending || liveStatus === "initializing" ? "Starting…" : "Connect account"}
                  </button>
                </div>
                {session?.qrDataUrl && (
                  <div className="mt-6 flex flex-col items-center gap-3 border-t border-[#eceef2] pt-5 sm:flex-row sm:items-center">
                    <img src={session.qrDataUrl} alt="WhatsApp QR code" className="h-52 w-52 rounded-md border border-[#eceef2] bg-white p-2" />
                    <div>
                      <p className="text-sm font-semibold text-[#1c1e21]">Scan with WhatsApp</p>
                      <p className="mt-1 max-w-sm text-xs leading-5 text-[#65676b]">
                        Open WhatsApp on your phone, go to Linked devices, and scan this code. The session stays on this server after you connect.
                      </p>
                    </div>
                  </div>
                )}
                {session?.error && <p className="mt-4 text-sm text-[#c95665]">{session.error}</p>}
                <div className="mt-7 grid gap-3 border-t border-[#eceef2] pt-5 sm:grid-cols-3">
                  {[
                    ["Quality rating", data.qualityRating || "—"],
                    ["Sent today", formatCount(data.usedToday)],
                    ["Failed today", formatCount(data.failedToday)],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-md bg-[#f7f8fa] p-4">
                      <p className="text-[10px] text-[#8a8d91]">{label}</p>
                      <p className="mt-1 text-sm font-bold text-[#1c1e21]">{value}</p>
                    </div>
                  ))}
                </div>
                {saveError && <p className="mt-4 text-sm text-[#c95665]">{saveError}</p>}
              </section>
              <section className="card">
                <h2 className="section-title">Account health</h2>
                <div className="mt-5 flex items-center gap-5">
                  <div className="grid h-20 w-20 place-items-center rounded-full border-[7px] border-[#1877F2]">
                    <span className="text-lg font-bold">{data.healthScore == null ? "—" : data.healthScore}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1c1e21]">{health.label}</p>
                    <p className="mt-1 text-xs leading-5 text-[#65676b]">{health.note}</p>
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
                ].map(([title, detail, icon]) => (
                  <button key={title} className="flex w-full items-center gap-4 py-4 text-left">
                    <div className="grid h-9 w-9 place-items-center rounded-md bg-[#f7f8fa] text-[#65676b]">
                      <Icon name={icon} size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#1c1e21]">{title}</p>
                      <p className="mt-1 text-[10px] text-[#8a8d91]">{detail}</p>
                    </div>
                    <Icon name="chevron" size={14} className="ml-auto text-[#8a8d91]" />
                  </button>
                ))}
              </div>
            </section>
          </>
        )}
      </QueryState>
    </div>
  );
}

export default WhatsApp;
