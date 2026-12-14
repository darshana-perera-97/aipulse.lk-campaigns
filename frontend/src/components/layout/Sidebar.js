import { Icon } from "../ui/Icon";
import { navSections } from "../../data/mock";

export function Sidebar({ page, setPage, open, setOpen }) {
  return (
    <>
      {open && (
        <button aria-label="Close navigation" className="fixed inset-0 z-30 bg-[#1c1e21]/25 backdrop-blur-[3px] lg:hidden" onClick={() => setOpen(false)} />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-[#e6e8ec] bg-white/95 px-3 py-5 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-3 pb-4">
          <button onClick={() => setPage("Dashboard")} className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-2xl bg-[#1877F2] text-white shadow-[0_8px_16px_rgba(24,119,242,0.28)]">
              <Icon name="chart" size={16} />
            </div>
            <div className="text-left">
              <span className="block text-[15px] font-semibold leading-none tracking-[-0.03em] text-[#1c1e21]">Ads Manager</span>
              <span className="mt-1 block text-[11px] text-[#8a8d91]">Meta campaigns</span>
            </div>
          </button>
          <button onClick={() => setOpen(false)} className="text-[#8a8d91] lg:hidden">
            <Icon name="close" size={16} />
          </button>
        </div>

        <div className="mx-2 mb-2 rounded-2xl border border-[#eceef2] bg-[#f7f8fa] p-2">
          <button className="flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left transition hover:bg-white">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-white text-[#1877F2]">
              <Icon name="briefcase" size={14} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-semibold text-[#1c1e21]">Growth HQ</p>
              <p className="truncate text-[10px] text-[#8a8d91]">act_1849201</p>
            </div>
            <Icon name="chevron" size={13} className="rotate-90 text-[#8a8d91]" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto pb-4">
          {navSections.map((section) => (
            <div key={section.label}>
              <p className="nav-section-label">{section.label}</p>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const active = page === item.label;
                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        setPage(item.label);
                        setOpen(false);
                      }}
                      className={`group relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-[13px] font-medium transition ${
                        active ? "bg-[#E7F3FF] text-[#1877F2]" : "text-[#65676b] hover:bg-[#f7f8fa] hover:text-[#1c1e21]"
                      }`}
                    >
                      {active && <span className="absolute left-1 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-[#1877F2]" />}
                      <Icon name={item.icon} size={16} />
                      <span>{item.label}</span>
                      {item.label === "Campaigns" && <span className="ml-auto rounded-full bg-white/80 px-1.5 py-0.5 text-[10px] font-semibold text-[#8a8d91]">4</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-auto space-y-3 border-t border-[#eceef2] px-1 pt-4">
          <button
            onClick={() => setPage("Settings")}
            className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-[13px] font-medium ${
              page === "Settings" ? "bg-[#E7F3FF] text-[#1877F2]" : "text-[#65676b] hover:bg-[#f7f8fa]"
            }`}
          >
            <Icon name="settings" size={16} />
            Settings
          </button>
          <div className="rounded-2xl bg-gradient-to-br from-[#E7F3FF] to-[#f7f8fa] p-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[12px] font-semibold text-[#1c1e21]">Credits</p>
              <span className="text-[11px] font-medium text-[#1877F2]">72%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/80">
              <div className="h-full w-[72%] rounded-full bg-[#1877F2]" />
            </div>
            <p className="mt-2 text-[11px] text-[#65676b]">
              2,760 left · <button className="font-semibold text-[#1877F2]">Upgrade</button>
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
