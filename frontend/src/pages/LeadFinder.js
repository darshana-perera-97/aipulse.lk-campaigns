import { useState } from "react";
import { Icon } from "../components/ui/Icon";
import { leads } from "../data/mock";

export function LeadFinder({ setPage }) {
  const [searched, setSearched] = useState(false);
  const [selected, setSelected] = useState([]);
  const toggle = (i) => setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  return (
    <div className="page-shell">
      {!searched ? (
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
                <input className="input mt-2" placeholder="e.g. Head of Marketing" defaultValue="Marketing Director" />
              </label>
              <label className="field-label">
                Location
                <input className="input mt-2" placeholder="City or country" defaultValue="United States" />
              </label>
              <label className="field-label">
                Industry
                <select className="input mt-2">
                  <option>Software & Technology</option>
                  <option>Retail & Ecommerce</option>
                  <option>Professional Services</option>
                </select>
              </label>
              <label className="field-label">
                Company size
                <select className="input mt-2">
                  <option>11–200 employees</option>
                  <option>1–10 employees</option>
                  <option>201–1,000 employees</option>
                </select>
              </label>
            </div>
            <div className="mt-5">
              <p className="field-label">Keywords</p>
              <div className="mt-2 flex min-h-11 flex-wrap items-center gap-2 rounded-md border border-[#eceef2] px-3 py-2">
                {["B2B", "SaaS", "Growth"].map((x) => (
                  <span key={x} className="rounded-lg bg-[#E7F3FF] px-2 py-1 text-xs font-medium text-[#1877F2]">
                    {x} ×
                  </span>
                ))}
                <input className="min-w-24 flex-1 text-xs outline-none" placeholder="Add keyword..." />
              </div>
            </div>
            <button onClick={() => setSearched(true)} className="primary-btn mt-6 w-full justify-center !py-3">
              <Icon name="search" size={17} />
              Find matching leads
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
                <b className="text-[#1c1e21]">1,248</b> matching leads
              </p>
            </div>
            {selected.length > 0 && (
              <button onClick={() => setPage("Contacts")} className="primary-btn">
                Save {selected.length} to contacts <Icon name="arrow" size={14} />
              </button>
            )}
          </div>
          <div className="grid gap-4 xl:grid-cols-[230px_minmax(0,1fr)]">
            <aside className="card h-fit">
              <h3 className="text-sm font-bold">Filters</h3>
              {["Job title", "Location", "Industry", "Company size", "Lead score"].map((f, i) => (
                <div key={f} className="border-b border-[#eceef2] py-4 last:border-0">
                  <button className="flex w-full items-center justify-between text-xs font-semibold text-[#1c1e21]">
                    {f}
                    <Icon name="chevron" size={12} className={i < 2 ? "rotate-90" : ""} />
                  </button>
                  {i < 2 && <p className="mt-2 text-[10px] text-[#8a8d91]">{i === 0 ? "Marketing Director" : "United States"}</p>}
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
                {leads.map((l, i) => (
                  <div key={l.name} className="flex items-center gap-3 border-b border-[#eceef2] p-4 last:border-0 hover:bg-[#f7f8fa]">
                    <button
                      onClick={() => toggle(i)}
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${
                        selected.includes(i) ? "border-[#1877F2] bg-[#1877F2] text-white" : "border-slate-300"
                      }`}
                    >
                      {selected.includes(i) && <Icon name="check" size={11} />}
                    </button>
                    <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-md text-xs font-bold ${l.color}`}>{l.initials}</div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#1c1e21]">{l.name}</p>
                      <p className="mt-0.5 truncate text-[10px] text-[#8a8d91]">
                        {l.role} at {l.company}
                      </p>
                    </div>
                    <div className="hidden w-36 items-center gap-1.5 text-[11px] text-[#65676b] md:flex">
                      <Icon name="location" size={13} />
                      {l.place}
                    </div>
                    <div className="hidden w-24 items-center gap-2 sm:flex">
                      <div className="h-1.5 w-10 overflow-hidden rounded-full bg-slate-100">
                        <div style={{ width: `${l.score}%` }} className="h-full bg-[#1877F2]" />
                      </div>
                      <span className="text-[10px] font-bold text-[#1877F2]">{l.score}%</span>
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
