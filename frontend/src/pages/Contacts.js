import { Icon } from "../components/ui/Icon";
import { MetricCard } from "../components/ui";
import { leads } from "../data/mock";

export function Contacts() {
  return (
    <div className="page-shell">
      <div className="mb-5 flex flex-wrap gap-2 sm:justify-end">
        <button className="secondary-btn">
          <Icon name="upload" size={15} />
          Import CSV
        </button>
        <button className="primary-btn">
          <Icon name="plus" size={15} />
          Add contact
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Total contacts" value="4,892" change="+8.2%" icon="users" />
        <MetricCard label="WhatsApp verified" value="4,328" change="88.4%" icon="phone" />
        <MetricCard label="Contact lists" value="12" change="+2" icon="file" />
      </div>
      <section className="card mt-4 !p-0 overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-[#eceef2] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Icon name="search" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a8d91]" />
            <input className="input !py-2 !pl-9" placeholder="Search contacts..." />
          </div>
          <button className="select-btn">
            <Icon name="filter" size={13} />
            All contacts
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[650px] w-full text-left">
            <thead>
              <tr className="bg-[#f7f8fa] text-[11px] font-medium text-[#8a8d91]">
                <th className="px-5 py-3">Contact</th>
                <th>Company</th>
                <th>WhatsApp</th>
                <th>Source</th>
                <th>Added</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.name} className="border-t border-[#eceef2]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className={`grid h-8 w-8 place-items-center rounded-lg text-[10px] font-bold ${l.color}`}>{l.initials}</div>
                      <div>
                        <p className="text-xs font-semibold text-[#1c1e21]">{l.name}</p>
                        <p className="text-[10px] text-[#8a8d91]">{l.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-xs text-[#65676b]">{l.company}</td>
                  <td>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1877F2]">
                      <Icon name="check" size={12} />
                      Verified
                    </span>
                  </td>
                  <td className="text-xs text-[#65676b]">Lead finder</td>
                  <td className="text-xs text-[#8a8d91]">May 28</td>
                  <td>
                    <Icon name="dots" size={15} className="text-[#8a8d91]" />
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

export default Contacts;
