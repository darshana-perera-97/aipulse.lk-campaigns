
export function Settings() {
  return (
    <div className="page-shell">
      <div className="grid gap-4 xl:grid-cols-[210px_1fr]">
        <aside className="card h-fit !p-2">
          {["Profile", "Workspace", "Team members", "Billing & usage", "Notifications"].map((x, i) => (
            <button
              key={x}
              className={`w-full rounded-md px-3 py-2.5 text-left text-xs font-medium ${
                i === 0 ? "bg-[#E7F3FF] text-[#1877F2]" : "text-[#65676b] hover:bg-[#f7f8fa]"
              }`}
            >
              {x}
            </button>
          ))}
        </aside>
        <section className="card">
          <h2 className="section-title">Personal information</h2>
          <p className="section-subtitle">Update your profile details</p>
          <div className="mt-6 flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-lg bg-[#E7F3FF] text-base font-bold text-[#1877F2]">JD</div>
            <button className="secondary-btn">Change photo</button>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="field-label">
              First name
              <input className="input mt-2" defaultValue="Jordan" />
            </label>
            <label className="field-label">
              Last name
              <input className="input mt-2" defaultValue="Davis" />
            </label>
            <label className="field-label sm:col-span-2">
              Email address
              <input className="input mt-2" defaultValue="jordan@wavely.co" />
            </label>
            <label className="field-label">
              Timezone
              <select className="input mt-2">
                <option>Pacific Time (PT)</option>
              </select>
            </label>
            <label className="field-label">
              Language
              <select className="input mt-2">
                <option>English (US)</option>
              </select>
            </label>
          </div>
          <button className="primary-btn mt-6">Save changes</button>
        </section>
      </div>
    </div>
  );
}

export default Settings;
