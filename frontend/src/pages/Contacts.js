import { useMemo, useState } from "react";
import { Icon } from "../components/ui/Icon";
import { MetricCard, QueryState } from "../components/ui";
import { useApi } from "../api/useApi";
import { avatarColor, formatCount, formatDate, initials } from "../api/format";

export function Contacts() {
  const [query, setQuery] = useState("");
  const { result, data, loading, error } = useApi("/api/contacts");
  const meta = result?.meta || {};
  const contacts = data || [];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter((contact) =>
      [contact.name, contact.company, contact.role, contact.source].some((value) =>
        String(value || "").toLowerCase().includes(q)
      )
    );
  }, [contacts, query]);

  return (
    <div className="page-shell">
      <QueryState loading={loading} error={error}>
        {data && (
          <>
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
              <MetricCard label="Total contacts" value={formatCount(meta.totalContacts)} change={meta.totalChange} icon="users" />
              <MetricCard label="WhatsApp verified" value={formatCount(meta.whatsappVerified)} change={meta.verifiedRate} icon="phone" />
              <MetricCard label="Contact lists" value={formatCount(meta.lists)} change={meta.listsChange} icon="file" />
            </div>
            <section className="card mt-4 !p-0 overflow-hidden">
              <div className="flex flex-col gap-3 border-b border-[#eceef2] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative max-w-sm flex-1">
                  <Icon name="search" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a8d91]" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="input !py-2 !pl-9"
                    placeholder="Search contacts..."
                  />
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
                    {filtered.map((contact, index) => (
                      <tr key={contact.id || contact.name} className="border-t border-[#eceef2]">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className={`grid h-8 w-8 place-items-center rounded-lg text-[10px] font-bold ${avatarColor(index)}`}>
                              {initials(contact.name)}
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-[#1c1e21]">{contact.name}</p>
                              <p className="text-[10px] text-[#8a8d91]">{contact.role}</p>
                            </div>
                          </div>
                        </td>
                        <td className="text-xs text-[#65676b]">{contact.company}</td>
                        <td>
                          {contact.whatsappVerified ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1877F2]">
                              <Icon name="check" size={12} />
                              Verified
                            </span>
                          ) : (
                            <span className="text-[11px] text-[#8a8d91]">Unverified</span>
                          )}
                        </td>
                        <td className="text-xs text-[#65676b]">{contact.source}</td>
                        <td className="text-xs text-[#8a8d91]">{formatDate(contact.addedAt)}</td>
                        <td>
                          <Icon name="dots" size={15} className="text-[#8a8d91]" />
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

export default Contacts;
