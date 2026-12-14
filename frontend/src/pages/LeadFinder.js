import { useEffect, useState } from "react";
import { Icon } from "../components/ui/Icon";
import { api, BACKEND_DOWN } from "../api/client";
import { avatarColor, formatCount, initials } from "../api/format";

const EMPTY_FORM = {
  jobTitle: "Marketing Director",
  location: "United States",
  industry: "Software & Technology",
  companySize: "11–200 employees",
  keywords: ["B2B", "SaaS", "Growth"],
};

function websiteHref(value) {
  const website = String(value || "").trim();
  if (!website) return "";
  return /^https?:\/\//i.test(website) ? website : `https://${website}`;
}

export function LeadFinder({ setPage }) {
  const [searched, setSearched] = useState(false);
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [keywordDraft, setKeywordDraft] = useState("");
  const [leads, setLeads] = useState([]);
  const [matchedEstimate, setMatchedEstimate] = useState(0);
  const [loading, setLoading] = useState(false);
  const [booting, setBooting] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let stop = false;
    api("/api/leads")
      .then((payload) => {
        if (stop) return;
        const rows = payload.data || [];
        if (rows.length) {
          setLeads(rows);
          setMatchedEstimate(payload.matchedEstimate || payload.total || rows.length);
          setSearched(true);
        }
      })
      .catch((err) => {
        if (!stop) setError(err.message || BACKEND_DOWN);
      })
      .finally(() => {
        if (!stop) setBooting(false);
      });
    return () => {
      stop = true;
    };
  }, []);

  const toggle = (id) => setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const addKeyword = (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const next = keywordDraft.trim();
    if (!next || form.keywords.includes(next)) return;
    setForm((current) => ({ ...current, keywords: [...current.keywords, next] }));
    setKeywordDraft("");
  };

  const search = async () => {
    setLoading(true);
    setError("");
    try {
      const payload = await api("/api/leads/search", { method: "POST", body: form });
      setLeads(payload.data || []);
      setMatchedEstimate(payload.matchedEstimate || payload.total || 0);
      setSelected([]);
      setSearched(true);
    } catch (err) {
      setError(err.message || BACKEND_DOWN);
    } finally {
      setLoading(false);
    }
  };

  const saveSelected = async () => {
    setSaving(true);
    setError("");
    try {
      await api("/api/leads/save", { method: "POST", body: { leadIds: selected } });
      setPage("Contacts");
    } catch (err) {
      setError(err.message || "Could not save contacts");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-shell">
      {booting ? (
        <p className="text-sm text-[#65676b]">Loading leads…</p>
      ) : !searched ? (
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 rounded-md bg-[#0866FF] px-6 py-8 text-white md:px-10 md:py-10">
            <div className="mb-5 grid h-11 w-11 place-items-center rounded-md bg-white/15">
              <Icon name="sparkles" />
            </div>
            <h2 className="max-w-lg text-2xl font-semibold tracking-[-0.03em] md:text-[28px]">Find your next best customers</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
              Search millions of verified business profiles and build a targeted WhatsApp-ready lead list in seconds.
            </p>
          </div>
          <section className="card">
            <h3 className="section-title">Who are you looking for?</h3>
            <p className="section-subtitle">Define your ideal customer profile</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="field-label">
                Job title
                <input className="input mt-2" placeholder="e.g. Head of Marketing" value={form.jobTitle} onChange={update("jobTitle")} />
              </label>
              <label className="field-label">
                Location
                <input className="input mt-2" placeholder="City or country" value={form.location} onChange={update("location")} />
              </label>
              <label className="field-label">
                Industry
                <select className="input mt-2" value={form.industry} onChange={update("industry")}>
                  <option>Software & Technology</option>
                  <option>Retail & Ecommerce</option>
                  <option>Professional Services</option>
                </select>
              </label>
              <label className="field-label">
                Company size
                <select className="input mt-2" value={form.companySize} onChange={update("companySize")}>
                  <option>11–200 employees</option>
                  <option>1–10 employees</option>
                  <option>201–1,000 employees</option>
                </select>
              </label>
            </div>
            <div className="mt-5">
              <p className="field-label">Keywords</p>
              <div className="mt-2 flex min-h-11 flex-wrap items-center gap-2 rounded-md border border-[#eceef2] px-3 py-2">
                {form.keywords.map((keyword) => (
                  <button
                    key={keyword}
                    type="button"
                    onClick={() => setForm((current) => ({ ...current, keywords: current.keywords.filter((item) => item !== keyword) }))}
                    className="rounded-lg bg-[#E7F3FF] px-2 py-1 text-xs font-medium text-[#1877F2]"
                  >
                    {keyword} ×
                  </button>
                ))}
                <input
                  className="min-w-24 flex-1 text-xs outline-none"
                  placeholder="Add keyword..."
                  value={keywordDraft}
                  onChange={(event) => setKeywordDraft(event.target.value)}
                  onKeyDown={addKeyword}
                />
              </div>
            </div>
            {error && <p className="mt-4 text-sm text-[#c95665]">{error}</p>}
            <button onClick={search} disabled={loading} className="primary-btn mt-6 w-full justify-center !py-3">
              <Icon name="search" size={17} />
              {loading ? "Searching…" : "Find matching leads"}
            </button>
          </section>
        </div>
      ) : (
        <>
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <button onClick={() => setSearched(false)} className="secondary-btn">
                ← Refine search
              </button>
              <p className="text-xs text-[#65676b]">
                <b className="text-[#1c1e21]">{formatCount(matchedEstimate)}</b> matching leads
              </p>
            </div>
            {selected.length > 0 && (
              <button onClick={saveSelected} disabled={saving} className="primary-btn">
                Save {selected.length} to contacts <Icon name="arrow" size={14} />
              </button>
            )}
          </div>
          {error && <p className="mb-4 text-sm text-[#c95665]">{error}</p>}
          <div className="grid gap-4 xl:grid-cols-[230px_minmax(0,1fr)]">
            <aside className="card h-fit">
              <h3 className="text-sm font-bold">Filters</h3>
              {[
                ["Job title", form.jobTitle],
                ["Location", form.location],
                ["Industry", form.industry],
                ["Company size", form.companySize],
                ["Lead score", ""],
              ].map(([label, value], index) => (
                <div key={label} className="border-b border-[#eceef2] py-4 last:border-0">
                  <button className="flex w-full items-center justify-between text-xs font-semibold text-[#1c1e21]">
                    {label}
                    <Icon name="chevron" size={12} className={index < 2 ? "rotate-90" : ""} />
                  </button>
                  {index < 2 && value && <p className="mt-2 text-[10px] text-[#8a8d91]">{value}</p>}
                </div>
              ))}
            </aside>
            <section className="card !p-0 overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#eceef2] p-4">
                <p className="text-xs text-[#65676b]">{selected.length} selected</p>
                <button className="select-btn">
                  Best match <Icon name="chevron" size={11} className="rotate-90" />
                </button>
              </div>
              <div>
                {leads.length === 0 && <p className="p-6 text-sm text-[#8a8d91]">No leads match these filters.</p>}
                {leads.map((lead, index) => (
                  <div key={lead.id} className="flex items-center gap-3 border-b border-[#eceef2] p-4 last:border-0 hover:bg-[#f7f8fa]">
                    <button
                      onClick={() => toggle(lead.id)}
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${
                        selected.includes(lead.id) ? "border-[#1877F2] bg-[#1877F2] text-white" : "border-slate-300"
                      }`}
                    >
                      {selected.includes(lead.id) && <Icon name="check" size={11} />}
                    </button>
                    <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-md text-xs font-bold ${avatarColor(index)}`}>
                      {initials(lead.name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#1c1e21]">{lead.name}</p>
                      <p className="mt-0.5 truncate text-[10px] text-[#8a8d91]">
                        {[lead.role, lead.place].filter(Boolean).join(" · ") || "Business"}
                      </p>
                      {lead.website && (
                        <a
                          href={websiteHref(lead.website)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-0.5 block truncate text-[10px] font-medium text-[#1877F2]"
                        >
                          {lead.website}
                        </a>
                      )}
                    </div>
                    <div className="hidden w-40 items-center gap-1.5 text-[11px] text-[#65676b] md:flex">
                      <Icon name="phone" size={13} />
                      <span className="truncate">{lead.phone || "No phone"}</span>
                    </div>
                    <div className="hidden w-24 items-center gap-2 sm:flex">
                      <div className="h-1.5 w-10 overflow-hidden rounded-full bg-slate-100">
                        <div style={{ width: `${lead.score}%` }} className="h-full bg-[#1877F2]" />
                      </div>
                      <span className="text-[10px] font-bold text-[#1877F2]">{lead.score}%</span>
                    </div>
                    <button className="grid h-8 w-8 place-items-center rounded-lg border border-[#eceef2] text-[#8a8d91]">
                      <Icon name="chevron" size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}

export default LeadFinder;
