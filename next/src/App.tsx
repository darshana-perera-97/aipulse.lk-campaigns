import { useMemo, useState } from "react";

type IconName =
  | "home"
  | "send"
  | "users"
  | "search"
  | "file"
  | "chart"
  | "message"
  | "settings"
  | "bell"
  | "plus"
  | "arrow"
  | "chevron"
  | "dots"
  | "check"
  | "clock"
  | "sparkles"
  | "calendar"
  | "filter"
  | "upload"
  | "link"
  | "menu"
  | "close"
  | "download"
  | "eye"
  | "phone"
  | "globe"
  | "briefcase"
  | "location"
  | "refresh";

const iconPaths: Record<IconName, React.ReactNode> = {
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  file: <><path d="M6 2h9l4 4v16H6z" /><path d="M14 2v5h5M9 13h6M9 17h6" /></>,
  chart: <><path d="M4 19V9M10 19V5M16 19v-7M22 19V2" /><path d="M2 19h22" /></>,
  message: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3 1.5-5A8 8 0 1 1 21 15Z" /><path d="M8 11h8M8 15h5" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21H9.6v-.09A1.7 1.7 0 0 0 8 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3V9.6h.09A1.7 1.7 0 0 0 4.6 8a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.09A1.7 1.7 0 0 0 16 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.1.38.3.72.6 1 .3.26.68.4 1.1.4h.09v4h-.09A1.7 1.7 0 0 0 19.4 15Z" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  dots: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  sparkles: <><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2ZM19 14l.7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7Z" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  filter: <path d="M4 5h16l-6 7v6l-4 2v-8Z" />,
  upload: <><path d="M12 3v13M7 8l5-5 5 5" /><path d="M4 15v5h16v-5" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.15 1.15" /><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.15-1.15" /></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  download: <><path d="M12 3v12M7 10l5 5 5-5M4 21h16" /></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.12.9.33 1.78.62 2.61a2 2 0 0 1-.45 2.11L8.9 10.7a16 16 0 0 0 4.4 4.4l1.28-1.27a2 2 0 0 1 2.11-.45c.83.29 1.7.5 2.61.62a2 2 0 0 1 1.7 2Z" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V4h6v3M3 12h18M10 12v2h4v-2" /></>,
  location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  refresh: <><path d="M20 7V3l-2 2a9 9 0 1 0 2 10" /><path d="M20 3h-4" /></>,
};

function Icon({ name, size = 18, className = "" }: { name: IconName; size?: number; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>{iconPaths[name]}</svg>;
}

const navItems: { label: string; icon: IconName }[] = [
  { label: "Dashboard", icon: "home" },
  { label: "Campaigns", icon: "send" },
  { label: "Lead finder", icon: "search" },
  { label: "Contacts", icon: "users" },
  { label: "Templates", icon: "file" },
  { label: "Analytics", icon: "chart" },
  { label: "WhatsApp", icon: "message" },
];

const campaigns = [
  { name: "Summer sale launch", segment: "Warm prospects", sent: "2,480", delivered: "98.2%", read: "84.6%", status: "Live", time: "Now" },
  { name: "Product demo follow-up", segment: "SaaS founders", sent: "1,208", delivered: "97.4%", read: "79.1%", status: "Completed", time: "May 22" },
  { name: "June webinar invite", segment: "Marketing leaders", sent: "—", delivered: "—", read: "—", status: "Scheduled", time: "Jun 08" },
  { name: "Re-engage inactive leads", segment: "Cold leads", sent: "876", delivered: "93.8%", read: "68.2%", status: "Paused", time: "May 19" },
];

const leads = [
  { name: "Sofia Martinez", role: "Head of Growth", company: "Novalabs", place: "Austin, US", score: 96, initials: "SM", color: "bg-[#efe9ff] text-[#7559c9]" },
  { name: "Noah Williams", role: "Marketing Director", company: "Clarity AI", place: "London, UK", score: 92, initials: "NW", color: "bg-[#e1f7ef] text-[#16875e]" },
  { name: "Maya Patel", role: "Founder & CEO", company: "Goodwork", place: "Toronto, CA", score: 89, initials: "MP", color: "bg-[#fff0da] text-[#bf7414]" },
  { name: "Liam Chen", role: "Revenue Operations", company: "Scalegrid", place: "Singapore", score: 87, initials: "LC", color: "bg-[#e4efff] text-[#3878c8]" },
  { name: "Emma Brooks", role: "Sales Manager", company: "Acme Cloud", place: "New York, US", score: 84, initials: "EB", color: "bg-[#ffe7ea] text-[#c95665]" },
];

function Status({ value }: { value: string }) {
  const styles: Record<string, string> = {
    Live: "bg-emerald-50 text-emerald-700",
    Completed: "bg-blue-50 text-blue-700",
    Scheduled: "bg-amber-50 text-amber-700",
    Paused: "bg-slate-100 text-slate-600",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[value] || styles.Paused}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{value}</span>;
}

function Header({ title, subtitle, onMenu }: { title: string; subtitle: string; onMenu: () => void }) {
  return (
    <header className="flex items-center justify-between gap-4 px-5 pb-5 pt-6 md:px-8 md:pt-7">
      <div className="flex min-w-0 items-center gap-3">
        <button onClick={onMenu} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"><Icon name="menu" /></button>
        <div className="min-w-0">
          <h1 className="truncate text-[22px] font-bold tracking-[-0.03em] text-slate-950 md:text-[25px]">{title}</h1>
          <p className="mt-0.5 hidden text-sm text-slate-500 sm:block">{subtitle}</p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button className="relative grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50">
          <Icon name="bell" size={17} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#16a571]" />
        </button>
        <div className="ml-1 hidden items-center gap-2.5 sm:flex">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#e4f6ef] text-xs font-bold text-[#087a53]">JD</div>
          <div className="hidden xl:block"><p className="text-xs font-semibold text-slate-900">Jordan Davis</p><p className="text-[10px] text-slate-400">Growth plan</p></div>
          <Icon name="chevron" size={13} className="rotate-90 text-slate-400" />
        </div>
      </div>
    </header>
  );
}

function Sidebar({ page, setPage, open, setOpen }: { page: string; setPage: (p: string) => void; open: boolean; setOpen: (v: boolean) => void }) {
  return (
    <>
      {open && <button aria-label="Close navigation" className="fixed inset-0 z-30 bg-slate-950/30 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[242px] flex-col border-r border-slate-200/80 bg-white px-3 py-5 transition-transform duration-300 lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-3 pb-7">
          <button onClick={() => setPage("Dashboard")} className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#075f48] text-white shadow-sm"><Icon name="message" size={19} /></div>
            <div className="text-left"><span className="block text-lg font-extrabold leading-none tracking-[-0.04em] text-slate-950">Wavely</span><span className="mt-1 block text-[9px] font-medium uppercase tracking-[.17em] text-slate-400">WhatsApp growth</span></div>
          </button>
          <button onClick={() => setOpen(false)} className="text-slate-400 lg:hidden"><Icon name="close" /></button>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <button key={item.label} onClick={() => { setPage(item.label); setOpen(false); }} className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${page === item.label ? "bg-[#eaf7f2] text-[#086b4e]" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`}>
              <Icon name={item.icon} size={17} />
              <span>{item.label}</span>
              {item.label === "Campaigns" && <span className="ml-auto rounded-md bg-white px-1.5 py-0.5 text-[9px] font-bold text-slate-400 shadow-sm">4</span>}
            </button>
          ))}
        </nav>
        <div className="mt-auto">
          <button onClick={() => setPage("Settings")} className={`mb-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium ${page === "Settings" ? "bg-[#eaf7f2] text-[#086b4e]" : "text-slate-500 hover:bg-slate-50"}`}><Icon name="settings" size={17} />Settings</button>
          <div className="rounded-2xl bg-[#f1f8f5] p-4">
            <div className="mb-3 flex items-center justify-between"><div className="grid h-8 w-8 place-items-center rounded-lg bg-white text-[#087a53] shadow-sm"><Icon name="sparkles" size={16} /></div><span className="text-[10px] font-semibold text-[#087a53]">72% used</span></div>
            <p className="text-xs font-semibold text-slate-800">2,760 credits left</p>
            <div className="my-2.5 h-1.5 overflow-hidden rounded-full bg-white"><div className="h-full w-[72%] rounded-full bg-[#12a474]" /></div>
            <button className="text-[11px] font-semibold text-[#087a53]">Upgrade plan <span aria-hidden="true">→</span></button>
          </div>
          <div className="mt-3 flex items-center gap-3 border-t border-slate-100 px-2 pt-4">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#dff3eb] text-[11px] font-bold text-[#087a53]">JD</div>
            <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-800">Jordan Davis</p><p className="truncate text-[10px] text-slate-400">jordan@wavely.co</p></div>
            <Icon name="dots" size={16} className="text-slate-400" />
          </div>
        </div>
      </aside>
    </>
  );
}

function MetricCard({ label, value, change, icon, tone = "green" }: { label: string; value: string; change: string; icon: IconName; tone?: string }) {
  const colors: Record<string, string> = { green: "bg-emerald-50 text-emerald-600", blue: "bg-blue-50 text-blue-600", violet: "bg-violet-50 text-violet-600", amber: "bg-amber-50 text-amber-600" };
  return <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,.02)] md:p-5">
    <div className="flex items-start justify-between"><div className={`grid h-9 w-9 place-items-center rounded-xl ${colors[tone]}`}><Icon name={icon} size={17} /></div><span className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">{change}</span></div>
    <p className="mt-5 text-[12px] font-medium text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-950">{value}</p>
  </div>;
}

function ActivityChart() {
  return <div className="relative mt-4 h-[220px] w-full">
    <div className="absolute inset-0 flex flex-col justify-between pb-6 text-[10px] text-slate-400">
      {[3000, 2250, 1500, 750, 0].map((n) => <div key={n} className="flex items-center gap-3"><span className="w-7 text-right">{n ? `${n / 1000}k` : "0"}</span><span className="h-px flex-1 bg-slate-100" /></div>)}
    </div>
    <svg className="absolute bottom-6 left-10 h-[180px] w-[calc(100%-2.5rem)] overflow-visible" viewBox="0 0 700 180" preserveAspectRatio="none">
      <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16a574" stopOpacity=".22" /><stop offset="1" stopColor="#16a574" stopOpacity="0" /></linearGradient></defs>
      <path d="M0 150 C45 142 62 122 108 130 S170 91 218 103 S282 52 330 72 S388 90 436 55 S502 18 550 46 S630 73 700 21 L700 180 L0 180Z" fill="url(#area)" />
      <path d="M0 150 C45 142 62 122 108 130 S170 91 218 103 S282 52 330 72 S388 90 436 55 S502 18 550 46 S630 73 700 21" fill="none" stroke="#0f9d70" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      {[["0","150"],["218","103"],["436","55"],["700","21"]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="4" fill="white" stroke="#0f9d70" strokeWidth="3" vectorEffect="non-scaling-stroke" />)}
    </svg>
    <div className="absolute bottom-0 left-10 right-0 flex justify-between text-[10px] text-slate-400"><span>May 19</span><span>May 21</span><span>May 23</span><span>May 25</span><span>May 27</span><span>May 29</span><span>May 31</span></div>
  </div>;
}

function Dashboard({ setPage, openCampaign }: { setPage: (p: string) => void; openCampaign: () => void }) {
  return <div className="px-5 pb-10 md:px-8">
    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <p className="text-sm text-slate-500">Here’s how your WhatsApp growth is performing.</p>
      <button onClick={openCampaign} className="primary-btn"><Icon name="plus" size={16} />Create campaign</button>
    </div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard label="Total messages sent" value="18,429" change="+12.5%" icon="send" />
      <MetricCard label="Read rate" value="82.6%" change="+5.2%" icon="eye" tone="blue" />
      <MetricCard label="Replies received" value="3,482" change="+8.4%" icon="message" tone="violet" />
      <MetricCard label="Qualified leads" value="1,096" change="+16.8%" icon="users" tone="amber" />
    </div>
    <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.75fr)_minmax(280px,.75fr)]">
      <section className="card">
        <div className="flex items-center justify-between"><div><h2 className="section-title">Message activity</h2><p className="section-subtitle">Messages sent over the last 14 days</p></div><button className="select-btn">Last 14 days <Icon name="chevron" size={12} className="rotate-90" /></button></div>
        <ActivityChart />
      </section>
      <section className="card">
        <div><h2 className="section-title">Campaign performance</h2><p className="section-subtitle">Total delivery funnel</p></div>
        <div className="relative mx-auto my-5 h-36 w-36">
          <div className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(#0f9d70 0 72%, #55c5a0 72% 88%, #d7eee6 88% 100%)" }} />
          <div className="absolute inset-[17px] grid place-items-center rounded-full bg-white text-center"><div><p className="text-2xl font-bold text-slate-950">82.6%</p><p className="text-[10px] text-slate-400">read rate</p></div></div>
        </div>
        <div className="space-y-3">
          {[["Delivered","17,968","bg-[#0f9d70]"],["Read","15,221","bg-[#55c5a0]"],["Replied","3,482","bg-[#d7eee6]"]].map(([l,v,c]) => <div key={l} className="flex items-center text-xs"><span className={`mr-2 h-2 w-2 rounded-full ${c}`} /><span className="text-slate-500">{l}</span><span className="ml-auto font-semibold text-slate-800">{v}</span></div>)}
        </div>
      </section>
    </div>
    <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(320px,.8fr)]">
      <section className="card !p-0 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4"><div><h2 className="section-title">Active campaigns</h2><p className="section-subtitle">Your most recent outreach</p></div><button onClick={() => setPage("Campaigns")} className="text-xs font-semibold text-[#087a53]">View all</button></div>
        <div className="overflow-x-auto"><table className="min-w-[620px] w-full text-left"><thead><tr className="border-y border-slate-100 bg-slate-50/60 text-[10px] font-semibold uppercase tracking-wider text-slate-400"><th className="px-5 py-3">Campaign</th><th>Sent</th><th>Read</th><th>Status</th><th></th></tr></thead><tbody>{campaigns.slice(0,3).map(c => <tr key={c.name} className="border-b border-slate-100 last:border-0"><td className="px-5 py-3.5"><p className="text-xs font-semibold text-slate-800">{c.name}</p><p className="mt-1 text-[10px] text-slate-400">{c.segment}</p></td><td className="text-xs text-slate-600">{c.sent}</td><td className="text-xs font-medium text-slate-700">{c.read}</td><td><Status value={c.status} /></td><td><Icon name="dots" size={15} className="text-slate-400" /></td></tr>)}</tbody></table></div>
      </section>
      <section className="card">
        <div className="flex items-center justify-between"><div><h2 className="section-title">Lead sources</h2><p className="section-subtitle">Where your leads come from</p></div><button className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200"><Icon name="dots" size={14} /></button></div>
        <div className="mt-6 flex h-28 items-end gap-3">
          {[56,84,42,68,91,64,76].map((h,i) => <div key={i} className="group flex h-full flex-1 items-end"><div style={{height:`${h}%`}} className={`w-full rounded-t-md transition group-hover:opacity-80 ${i === 4 ? "bg-[#0f9d70]" : "bg-[#d7eee6]"}`} /></div>)}
        </div>
        <div className="mt-5 space-y-3">{[["Lead finder","548","52%"],["CSV import","306","29%"],["Manual","198","19%"]].map(([l,v,p])=><div key={l} className="flex items-center text-xs"><span className="font-medium text-slate-600">{l}</span><span className="ml-auto text-slate-400">{v}</span><span className="ml-3 w-9 text-right font-semibold text-slate-800">{p}</span></div>)}</div>
      </section>
    </div>
  </div>;
}

function Campaigns({ openCampaign }: { openCampaign: () => void }) {
  const [query, setQuery] = useState("");
  const filtered = campaigns.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
  return <div className="px-5 pb-10 md:px-8">
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="relative max-w-sm flex-1"><Icon name="search" size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search campaigns..." className="input !pl-10" /></div><button onClick={openCampaign} className="primary-btn"><Icon name="plus" size={16} />Create campaign</button></div>
    <div className="grid gap-3 sm:grid-cols-3"><div className="card !p-4"><p className="text-[11px] text-slate-500">All campaigns</p><p className="mt-2 text-2xl font-bold">24</p></div><div className="card !p-4"><p className="text-[11px] text-slate-500">Messages sent</p><p className="mt-2 text-2xl font-bold">18,429</p></div><div className="card !p-4"><p className="text-[11px] text-slate-500">Avg. read rate</p><p className="mt-2 text-2xl font-bold">82.6%</p></div></div>
    <section className="card mt-4 !p-0 overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h2 className="section-title">All campaigns</h2><p className="section-subtitle">{filtered.length} campaigns shown</p></div><button className="select-btn"><Icon name="filter" size={13} /> Filter</button></div>
      <div className="overflow-x-auto"><table className="min-w-[760px] w-full text-left"><thead><tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400"><th className="px-5 py-3">Campaign</th><th>Sent</th><th>Delivered</th><th>Read rate</th><th>Status</th><th>Run date</th><th></th></tr></thead><tbody>{filtered.map(c=><tr key={c.name} className="border-t border-slate-100 hover:bg-slate-50/50"><td className="px-5 py-4"><p className="text-xs font-semibold text-slate-800">{c.name}</p><p className="mt-1 text-[10px] text-slate-400">{c.segment}</p></td><td className="text-xs text-slate-600">{c.sent}</td><td className="text-xs text-slate-600">{c.delivered}</td><td className="text-xs font-semibold text-slate-700">{c.read}</td><td><Status value={c.status}/></td><td className="text-xs text-slate-500">{c.time}</td><td><button><Icon name="dots" size={15} className="text-slate-400"/></button></td></tr>)}</tbody></table></div>
    </section>
  </div>;
}

function LeadFinder({ setPage }: { setPage: (p:string)=>void }) {
  const [searched,setSearched] = useState(false);
  const [selected,setSelected] = useState<number[]>([]);
  const toggle=(i:number)=>setSelected(s=>s.includes(i)?s.filter(x=>x!==i):[...s,i]);
  return <div className="px-5 pb-10 md:px-8">
    {!searched ? <div className="mx-auto max-w-4xl">
      <div className="mb-6 rounded-3xl bg-[#075f48] px-6 py-8 text-white md:px-10 md:py-10">
        <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-white/12"><Icon name="sparkles" /></div><h2 className="max-w-lg text-2xl font-bold tracking-tight md:text-3xl">Find your next best customers</h2><p className="mt-2 max-w-xl text-sm leading-6 text-emerald-100/80">Search millions of verified business profiles and build a targeted WhatsApp-ready lead list in seconds.</p>
      </div>
      <section className="card">
        <h3 className="section-title">Who are you looking for?</h3><p className="section-subtitle">Define your ideal customer profile</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="field-label">Job title<input className="input mt-2" placeholder="e.g. Head of Marketing" defaultValue="Marketing Director" /></label>
          <label className="field-label">Location<input className="input mt-2" placeholder="City or country" defaultValue="United States" /></label>
          <label className="field-label">Industry<select className="input mt-2"><option>Software & Technology</option><option>Retail & Ecommerce</option><option>Professional Services</option></select></label>
          <label className="field-label">Company size<select className="input mt-2"><option>11–200 employees</option><option>1–10 employees</option><option>201–1,000 employees</option></select></label>
        </div>
        <div className="mt-5"><p className="field-label">Keywords</p><div className="mt-2 flex min-h-11 flex-wrap items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">{["B2B","SaaS","Growth"].map(x=><span key={x} className="rounded-lg bg-[#eaf7f2] px-2 py-1 text-xs font-medium text-[#087a53]">{x} ×</span>)}<input className="min-w-24 flex-1 text-xs outline-none" placeholder="Add keyword..." /></div></div>
        <button onClick={()=>setSearched(true)} className="primary-btn mt-6 w-full justify-center !py-3"><Icon name="search" size={17}/>Find matching leads</button>
      </section>
    </div> : <>
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div className="flex items-center gap-3"><button onClick={()=>setSearched(false)} className="secondary-btn">← Refine search</button><p className="text-xs text-slate-500"><b className="text-slate-800">1,248</b> matching leads</p></div>{selected.length>0&&<button onClick={()=>setPage("Contacts")} className="primary-btn">Save {selected.length} to contacts <Icon name="arrow" size={14}/></button>}</div>
      <div className="grid gap-4 xl:grid-cols-[230px_minmax(0,1fr)]">
        <aside className="card h-fit"><h3 className="text-sm font-bold">Filters</h3>{["Job title","Location","Industry","Company size","Lead score"].map((f,i)=><div key={f} className="border-b border-slate-100 py-4 last:border-0"><button className="flex w-full items-center justify-between text-xs font-semibold text-slate-700">{f}<Icon name="chevron" size={12} className={i<2?"rotate-90":""}/></button>{i<2&&<p className="mt-2 text-[10px] text-slate-400">{i===0?"Marketing Director":"United States"}</p>}</div>)}</aside>
        <section className="card !p-0 overflow-hidden"><div className="flex items-center justify-between border-b border-slate-100 p-4"><p className="text-xs text-slate-500">{selected.length} selected</p><button className="select-btn">Best match <Icon name="chevron" size={11} className="rotate-90"/></button></div><div>{leads.map((l,i)=><div key={l.name} className="flex items-center gap-3 border-b border-slate-100 p-4 last:border-0 hover:bg-slate-50/50"><button onClick={()=>toggle(i)} className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${selected.includes(i)?"border-[#0f9d70] bg-[#0f9d70] text-white":"border-slate-300"}`}>{selected.includes(i)&&<Icon name="check" size={11}/>}</button><div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xs font-bold ${l.color}`}>{l.initials}</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-800">{l.name}</p><p className="mt-0.5 truncate text-[10px] text-slate-400">{l.role} at {l.company}</p></div><div className="hidden w-36 items-center gap-1.5 text-[11px] text-slate-500 md:flex"><Icon name="location" size={13}/>{l.place}</div><div className="hidden w-24 items-center gap-2 sm:flex"><div className="h-1.5 w-10 overflow-hidden rounded-full bg-slate-100"><div style={{width:`${l.score}%`}} className="h-full bg-[#11a474]"/></div><span className="text-[10px] font-bold text-emerald-700">{l.score}%</span></div><button className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-400"><Icon name="chevron" size={13}/></button></div>)}</div></section>
      </div>
    </>}
  </div>;
}

function Contacts() {
  return <div className="px-5 pb-10 md:px-8">
    <div className="mb-5 flex flex-wrap gap-2 sm:justify-end"><button className="secondary-btn"><Icon name="upload" size={15}/>Import CSV</button><button className="primary-btn"><Icon name="plus" size={15}/>Add contact</button></div>
    <div className="grid gap-3 sm:grid-cols-3"><MetricCard label="Total contacts" value="4,892" change="+8.2%" icon="users"/><MetricCard label="WhatsApp verified" value="4,328" change="88.4%" icon="phone" tone="blue"/><MetricCard label="Contact lists" value="12" change="+2" icon="file" tone="violet"/></div>
    <section className="card mt-4 !p-0 overflow-hidden"><div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"><div className="relative max-w-sm flex-1"><Icon name="search" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input className="input !py-2 !pl-9" placeholder="Search contacts..."/></div><button className="select-btn"><Icon name="filter" size={13}/>All contacts</button></div>
      <div className="overflow-x-auto"><table className="min-w-[650px] w-full text-left"><thead><tr className="bg-slate-50 text-[10px] uppercase text-slate-400"><th className="px-5 py-3">Contact</th><th>Company</th><th>WhatsApp</th><th>Source</th><th>Added</th><th></th></tr></thead><tbody>{leads.map(l=><tr key={l.name} className="border-t border-slate-100"><td className="px-5 py-3.5"><div className="flex items-center gap-3"><div className={`grid h-8 w-8 place-items-center rounded-lg text-[10px] font-bold ${l.color}`}>{l.initials}</div><div><p className="text-xs font-semibold text-slate-800">{l.name}</p><p className="text-[10px] text-slate-400">{l.role}</p></div></div></td><td className="text-xs text-slate-600">{l.company}</td><td><span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700"><Icon name="check" size={12}/>Verified</span></td><td className="text-xs text-slate-500">Lead finder</td><td className="text-xs text-slate-400">May 28</td><td><Icon name="dots" size={15} className="text-slate-400"/></td></tr>)}</tbody></table></div>
    </section>
  </div>;
}

const templates = [
  {title:"New product announcement",tag:"Marketing",text:"Hey {{first_name}}! We’ve just launched something we think you’ll love. Want a quick look?",color:"bg-[#e7f6f0] text-[#087a53]"},
  {title:"Webinar reminder",tag:"Utility",text:"Hi {{first_name}}, a quick reminder that our live session starts tomorrow at 10 AM.",color:"bg-[#e8f0ff] text-[#4273c6]"},
  {title:"Re-engagement offer",tag:"Marketing",text:"It’s been a while! Here’s 20% off to welcome you back. Use code WELCOME20.",color:"bg-[#fff2dd] text-[#b66e18]"},
  {title:"Demo follow-up",tag:"Sales",text:"Thanks for your time today, {{first_name}}. Any questions about how we can help {{company}}?",color:"bg-[#f0eaff] text-[#7859c4]"},
  {title:"Order confirmation",tag:"Utility",text:"Your order #{{order_id}} is confirmed. We’ll let you know as soon as it’s on the way.",color:"bg-[#e8f0ff] text-[#4273c6]"},
  {title:"Event invitation",tag:"Marketing",text:"You’re invited! Join the brightest minds in growth for an evening of ideas and connections.",color:"bg-[#e7f6f0] text-[#087a53]"},
];

function Templates({ openCampaign }: { openCampaign:()=>void }) {
  return <div className="px-5 pb-10 md:px-8"><div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="flex gap-2"><button className="select-btn">All templates</button><button className="select-btn">Marketing</button><button className="select-btn">Utility</button></div><button className="primary-btn"><Icon name="plus" size={15}/>New template</button></div>
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">{templates.map((t,i)=><article key={t.title} className="card group"><div className="flex items-start justify-between"><div className={`grid h-10 w-10 place-items-center rounded-xl ${t.color}`}><Icon name="message" size={18}/></div><Icon name="dots" size={16} className="text-slate-400"/></div><div className="mt-5 flex items-center gap-2"><h3 className="text-sm font-bold text-slate-900">{t.title}</h3><span className={`rounded-md px-2 py-0.5 text-[9px] font-semibold ${t.color}`}>{t.tag}</span></div><div className="mt-4 rounded-xl bg-slate-50 p-4"><p className="text-xs leading-5 text-slate-600">{t.text}</p><p className="mt-3 text-[9px] text-slate-400">10:42 AM&nbsp; ✓✓</p></div><div className="mt-4 flex items-center justify-between"><span className="text-[10px] text-slate-400">Used {12+i*7} times</span><button onClick={openCampaign} className="text-xs font-semibold text-[#087a53]">Use template →</button></div></article>)}</div>
  </div>;
}

function Analytics() {
  return <div className="px-5 pb-10 md:px-8"><div className="mb-5 flex justify-end"><button className="select-btn"><Icon name="calendar" size={13}/>May 19 – May 31</button></div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><MetricCard label="Delivery rate" value="97.5%" change="+2.1%" icon="check"/><MetricCard label="Read rate" value="82.6%" change="+5.2%" icon="eye" tone="blue"/><MetricCard label="Reply rate" value="18.9%" change="+3.8%" icon="message" tone="violet"/><MetricCard label="Conversion rate" value="6.4%" change="+1.4%" icon="chart" tone="amber"/></div>
    <div className="mt-4 grid gap-4 xl:grid-cols-[1.5fr_1fr]"><section className="card"><div className="flex justify-between"><div><h2 className="section-title">Engagement overview</h2><p className="section-subtitle">Daily message engagement</p></div><div className="flex gap-3 text-[10px]"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#0f9d70]"/>Read</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#a3d8c6]"/>Replied</span></div></div><ActivityChart/></section><section className="card"><h2 className="section-title">Best time to send</h2><p className="section-subtitle">Based on reply activity</p><div className="mt-6 grid grid-cols-7 gap-2">{Array.from({length:35},(_,i)=><div key={i} className="aspect-square rounded-md" style={{backgroundColor:`rgba(15,157,112,${.1+((i*7)%9)/10})`}}/> )}</div><div className="mt-4 flex justify-between text-[9px] text-slate-400"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div><div className="mt-5 rounded-xl bg-[#eff8f5] p-3 text-xs text-[#087a53]"><b>Best window:</b> Wednesday, 10–11 AM</div></section></div>
  </div>;
}

function WhatsApp() {
  const [connected,setConnected]=useState(true);
  return <div className="px-5 pb-10 md:px-8"><div className="grid gap-4 xl:grid-cols-[1.25fr_.75fr]"><section className="card"><div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-4"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e5f7f0] text-[#0f9d70]"><Icon name="message" size={26}/></div><div><div className="flex items-center gap-2"><h2 className="text-base font-bold">Wavely Business</h2>{connected&&<span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-700">Connected</span>}</div><p className="mt-1 text-xs text-slate-500">+1 (415) 555-0198</p></div></div><button onClick={()=>setConnected(!connected)} className="secondary-btn">{connected?"Disconnect":"Connect account"}</button></div><div className="mt-7 grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3">{[["Quality rating","High"],["Daily limit","10,000"],["Used today","2,480"]].map(([l,v])=><div key={l} className="rounded-xl bg-slate-50 p-4"><p className="text-[10px] text-slate-400">{l}</p><p className="mt-1 text-sm font-bold text-slate-800">{v}</p></div>)}</div></section><section className="card"><h2 className="section-title">Account health</h2><div className="mt-5 flex items-center gap-5"><div className="grid h-20 w-20 place-items-center rounded-full border-[7px] border-[#22af7d]"><span className="text-lg font-bold">92</span></div><div><p className="text-sm font-semibold text-slate-800">Excellent</p><p className="mt-1 text-xs leading-5 text-slate-500">Your account is in great standing.</p></div></div></section></div>
    <section className="card mt-4"><h2 className="section-title">WhatsApp Business settings</h2><p className="section-subtitle">Manage your sender profile and messaging preferences</p><div className="mt-5 divide-y divide-slate-100">{[["Business profile","Name, description, address and website","briefcase"],["Message limits","View limits and request an increase","chart"],["Webhook settings","Configure message status events","link"],["Reconnect number","Refresh your WhatsApp connection","refresh"]].map(([a,b,c])=><button key={a} className="flex w-full items-center gap-4 py-4 text-left"><div className="grid h-9 w-9 place-items-center rounded-xl bg-slate-50 text-slate-500"><Icon name={c as IconName} size={16}/></div><div><p className="text-xs font-semibold text-slate-800">{a}</p><p className="mt-1 text-[10px] text-slate-400">{b}</p></div><Icon name="chevron" size={14} className="ml-auto text-slate-400"/></button>)}</div></section>
  </div>;
}

function Settings() {
  return <div className="px-5 pb-10 md:px-8"><div className="grid gap-4 xl:grid-cols-[210px_1fr]"><aside className="card h-fit !p-2">{["Profile","Workspace","Team members","Billing & usage","Notifications"].map((x,i)=><button key={x} className={`w-full rounded-xl px-3 py-2.5 text-left text-xs font-medium ${i===0?"bg-[#eaf7f2] text-[#087a53]":"text-slate-500 hover:bg-slate-50"}`}>{x}</button>)}</aside><section className="card"><h2 className="section-title">Personal information</h2><p className="section-subtitle">Update your profile details</p><div className="mt-6 flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#dff3eb] text-base font-bold text-[#087a53]">JD</div><button className="secondary-btn">Change photo</button></div><div className="mt-6 grid gap-5 sm:grid-cols-2"><label className="field-label">First name<input className="input mt-2" defaultValue="Jordan"/></label><label className="field-label">Last name<input className="input mt-2" defaultValue="Davis"/></label><label className="field-label sm:col-span-2">Email address<input className="input mt-2" defaultValue="jordan@wavely.co"/></label><label className="field-label">Timezone<select className="input mt-2"><option>Pacific Time (PT)</option></select></label><label className="field-label">Language<select className="input mt-2"><option>English (US)</option></select></label></div><button className="primary-btn mt-6">Save changes</button></section></div></div>;
}

function CampaignModal({ onClose }: { onClose:()=>void }) {
  const [step,setStep]=useState(1);
  const [launched,setLaunched]=useState(false);
  if(launched) return <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 backdrop-blur-sm"><div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Icon name="check" size={30}/></div><h2 className="mt-5 text-xl font-bold">Campaign is ready!</h2><p className="mt-2 text-sm leading-6 text-slate-500">Your campaign has been scheduled for June 8 at 10:00 AM.</p><button onClick={onClose} className="primary-btn mt-6 w-full justify-center">View campaigns</button></div></div>;
  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 backdrop-blur-sm sm:items-center sm:p-5"><div className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-7"><div><p className="text-[10px] font-bold uppercase tracking-wider text-[#0f9d70]">Step {step} of 3</p><h2 className="mt-1 text-lg font-bold">Create WhatsApp campaign</h2></div><button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-xl bg-slate-50 text-slate-500"><Icon name="close" size={17}/></button></div>
    <div className="flex gap-2 px-5 pt-5 sm:px-7">{[1,2,3].map(i=><div key={i} className={`h-1.5 flex-1 rounded-full ${i<=step?"bg-[#0f9d70]":"bg-slate-100"}`}/>)}</div>
    <div className="p-5 sm:p-7">
      {step===1&&<div><h3 className="section-title">Campaign details</h3><p className="section-subtitle">Name your campaign and select your audience.</p><div className="mt-6 space-y-5"><label className="field-label">Campaign name<input className="input mt-2" defaultValue="June webinar invitation"/></label><label className="field-label">Audience<select className="input mt-2"><option>Marketing leaders · 1,248 contacts</option><option>Warm prospects · 2,480 contacts</option><option>SaaS founders · 864 contacts</option></select></label><div className="rounded-xl border border-[#bde4d5] bg-[#f1faf7] p-4"><div className="flex gap-3"><Icon name="users" className="text-[#0f9d70]"/><div><p className="text-xs font-semibold text-slate-800">1,248 people will receive this campaign</p><p className="mt-1 text-[10px] text-slate-500">1,203 have a verified WhatsApp number</p></div></div></div></div></div>}
      {step===2&&<div><h3 className="section-title">Write your message</h3><p className="section-subtitle">Choose a template and personalize it.</p><div className="mt-5 grid gap-5 md:grid-cols-[1fr_240px]"><div><label className="field-label">Template<select className="input mt-2"><option>Webinar reminder</option><option>New product announcement</option></select></label><label className="field-label mt-5 block">Message<textarea className="input mt-2 min-h-40 resize-none leading-6" defaultValue={"Hi {{first_name}} 👋\n\nJoin us for a live session on scaling your growth with WhatsApp.\n\nSave your spot below!"}/></label><div className="mt-2 flex justify-between text-[10px] text-slate-400"><span>Variables: first_name</span><span>148 / 1,024</span></div></div><div><p className="field-label mb-2">Preview</p><div className="rounded-2xl bg-[#e9e4dc] p-4"><div className="rounded-xl bg-[#dcf8c6] p-3 shadow-sm"><p className="text-[11px] leading-5 text-slate-700">Hi Jordan 👋<br/><br/>Join us for a live session on scaling your growth with WhatsApp.<br/><br/>Save your spot below!</p><p className="mt-1 text-right text-[8px] text-slate-400">10:42 AM&nbsp; ✓✓</p></div></div></div></div></div>}
      {step===3&&<div><h3 className="section-title">Review & schedule</h3><p className="section-subtitle">Confirm the details before launching.</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{[["Campaign","June webinar invitation"],["Audience","1,248 contacts"],["Template","Webinar reminder"],["Estimated credits","1,203 credits"]].map(([a,b])=><div key={a} className="rounded-xl bg-slate-50 p-4"><p className="text-[10px] text-slate-400">{a}</p><p className="mt-1 text-xs font-semibold text-slate-800">{b}</p></div>)}</div><div className="mt-5 grid gap-3 sm:grid-cols-2"><button className="rounded-xl border-2 border-[#0f9d70] bg-[#f1faf7] p-4 text-left"><p className="text-xs font-bold text-[#087a53]">Send now</p><p className="mt-1 text-[10px] text-slate-500">Start immediately</p></button><button className="rounded-xl border border-slate-200 p-4 text-left"><p className="text-xs font-bold text-slate-700">Schedule for later</p><p className="mt-1 text-[10px] text-slate-500">Choose a date and time</p></button></div></div>}
    </div>
    <div className="sticky bottom-0 flex items-center justify-between border-t border-slate-100 bg-white px-5 py-4 sm:px-7"><button onClick={()=>step===1?onClose():setStep(step-1)} className="secondary-btn">{step===1?"Cancel":"Back"}</button><button onClick={()=>step<3?setStep(step+1):setLaunched(true)} className="primary-btn">{step===3?"Launch campaign":"Continue"}<Icon name="arrow" size={14}/></button></div>
  </div></div>;
}

const pageMeta: Record<string,[string,string]> = {
  Dashboard:["Dashboard","Welcome back, Jordan"],
  Campaigns:["Campaigns","Create, schedule and track your outreach"],
  "Lead finder":["Lead finder","Discover verified prospects for your next campaign"],
  Contacts:["Contacts","Manage your audiences and customer lists"],
  Templates:["Message templates","Create reusable, WhatsApp-approved messages"],
  Analytics:["Analytics","Understand what drives replies and conversions"],
  WhatsApp:["WhatsApp account","Manage your connected business number"],
  Settings:["Settings","Manage your account and workspace preferences"],
};

export default function App() {
  const [page,setPage]=useState("Dashboard");
  const [menuOpen,setMenuOpen]=useState(false);
  const [campaignOpen,setCampaignOpen]=useState(false);
  const [title,subtitle]=useMemo(()=>pageMeta[page]||pageMeta.Dashboard,[page]);
  return <div className="min-h-screen bg-[#f6f8f7] text-slate-900">
    <div className="flex min-h-screen">
      <Sidebar page={page} setPage={setPage} open={menuOpen} setOpen={setMenuOpen}/>
      <main className="min-w-0 flex-1 overflow-hidden">
        <Header title={title} subtitle={subtitle} onMenu={()=>setMenuOpen(true)}/>
        {page==="Dashboard"&&<Dashboard setPage={setPage} openCampaign={()=>setCampaignOpen(true)}/>}
        {page==="Campaigns"&&<Campaigns openCampaign={()=>setCampaignOpen(true)}/>}
        {page==="Lead finder"&&<LeadFinder setPage={setPage}/>}
        {page==="Contacts"&&<Contacts/>}
        {page==="Templates"&&<Templates openCampaign={()=>setCampaignOpen(true)}/>}
        {page==="Analytics"&&<Analytics/>}
        {page==="WhatsApp"&&<WhatsApp/>}
        {page==="Settings"&&<Settings/>}
      </main>
    </div>
    {campaignOpen&&<CampaignModal onClose={()=>setCampaignOpen(false)}/>}
  </div>;
}
