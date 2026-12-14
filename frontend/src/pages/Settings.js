import { useEffect, useState } from "react";
import { QueryState } from "../components/ui";
import { api } from "../api/client";
import { useApi } from "../api/useApi";
import { initials } from "../api/format";

const SECTIONS = ["Profile", "Workspace", "Team members", "Billing & usage", "Notifications"];
const TIMEZONES = ["Pacific Time (PT)", "Eastern Time (ET)", "UTC", "India Standard Time (IST)"];
const LANGUAGES = ["English (US)", "English (UK)"];

export function Settings({ onSaved }) {
  const { data, loading, error } = useApi("/api/settings");
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data?.profile) setForm(data.profile);
  }, [data]);

  const update = (key) => (event) => {
    setSaved(false);
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const save = async () => {
    setSaving(true);
    setSaveError("");
    try {
      const payload = await api("/api/settings/profile", { method: "PATCH", body: form });
      setForm(payload.data);
      setSaved(true);
      onSaved?.();
    } catch (err) {
      setSaveError(err.message || "Could not save settings");
    } finally {
      setSaving(false);
    }
  };

  const timezoneOptions = form && !TIMEZONES.includes(form.timezone) ? [form.timezone, ...TIMEZONES] : TIMEZONES;
  const languageOptions = form && !LANGUAGES.includes(form.language) ? [form.language, ...LANGUAGES] : LANGUAGES;

  return (
    <div className="page-shell">
      <QueryState loading={loading} error={error}>
        {form && (
          <div className="grid gap-4 xl:grid-cols-[210px_1fr]">
            <aside className="card h-fit !p-2">
              {SECTIONS.map((section, index) => (
                <button
                  key={section}
                  className={`w-full rounded-md px-3 py-2.5 text-left text-xs font-medium ${
                    index === 0 ? "bg-[#E7F3FF] text-[#1877F2]" : "text-[#65676b] hover:bg-[#f7f8fa]"
                  }`}
                >
                  {section}
                </button>
              ))}
            </aside>
            <section className="card">
              <h2 className="section-title">Personal information</h2>
              <p className="section-subtitle">Update your profile details</p>
              <div className="mt-6 flex items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-lg bg-[#E7F3FF] text-base font-bold text-[#1877F2]">
                  {initials(`${form.firstName} ${form.lastName}`)}
                </div>
                <button className="secondary-btn">Change photo</button>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="field-label">
                  First name
                  <input className="input mt-2" value={form.firstName} onChange={update("firstName")} />
                </label>
                <label className="field-label">
                  Last name
                  <input className="input mt-2" value={form.lastName} onChange={update("lastName")} />
                </label>
                <label className="field-label sm:col-span-2">
                  Email address
                  <input className="input mt-2" value={form.email} onChange={update("email")} />
                </label>
                <label className="field-label">
                  Timezone
                  <select className="input mt-2" value={form.timezone} onChange={update("timezone")}>
                    {timezoneOptions.map((timezone) => (
                      <option key={timezone}>{timezone}</option>
                    ))}
                  </select>
                </label>
                <label className="field-label">
                  Language
                  <select className="input mt-2" value={form.language} onChange={update("language")}>
                    {languageOptions.map((language) => (
                      <option key={language}>{language}</option>
                    ))}
                  </select>
                </label>
              </div>
              {saveError && <p className="mt-4 text-sm text-[#c95665]">{saveError}</p>}
              <button onClick={save} disabled={saving} className="primary-btn mt-6">
                {saving ? "Saving…" : saved ? "Saved" : "Save changes"}
              </button>
            </section>
          </div>
        )}
      </QueryState>
    </div>
  );
}

export default Settings;
