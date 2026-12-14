import { useEffect, useMemo, useState } from "react";
import { Icon } from "./ui/Icon";
import { api, upload, API_BASE } from "../api/client";
import { useApi } from "../api/useApi";
import { formatCount, previewMessage } from "../api/format";

export function CampaignModal({ onClose, onCreated }) {
  const [step, setStep] = useState(1);
  const [launched, setLaunched] = useState(null);
  const [name, setName] = useState("June webinar invitation");
  const [audienceId, setAudienceId] = useState("");
  const [templateId, setTemplateId] = useState("");
  const [message, setMessage] = useState("");
  const [schedule, setSchedule] = useState("now");
  const [runAt, setRunAt] = useState("2026-06-08T10:00");
  const [media, setMedia] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const { data: settings } = useApi("/api/settings");
  const { data: templates } = useApi("/api/templates");
  const { data: contactList } = useApi("/api/contacts");
  const templateList = templates || [];
  const audiences = useMemo(() => {
    const contacts = contactList || [];
    const withPhone = contacts.filter((contact) => String(contact.phone || "").trim());
    const fromLeads = withPhone.filter((contact) => contact.source === "Lead finder");
    return [
      { id: "all-phones", name: "All contacts with a phone", contacts: withPhone.length, verified: withPhone.length },
      { id: "lead-finder", name: "Lead finder contacts", contacts: fromLeads.length, verified: fromLeads.length },
    ];
  }, [contactList]);
  const audience = audiences.find((item) => item.id === audienceId) || audiences[0];
  const template = templateList.find((item) => item.id === templateId) || templateList[0];

  useEffect(() => {
    if (!audienceId && audiences[0]) setAudienceId(audiences[0].id);
  }, [audienceId, audiences]);

  useEffect(() => {
    if (!templateId && templateList.length) {
      const preferred = templateList.find((item) => item.id === "tpl-webinar") || templateList[0];
      setTemplateId(preferred.id);
    }
  }, [templateId, templateList]);

  useEffect(() => {
    if (template?.text) setMessage(template.text);
  }, [template]);

  const launch = async () => {
    setSubmitting(true);
    setError("");
    try {
      const payload = await api("/api/campaigns", {
        method: "POST",
        body: {
          name,
          segment: audience?.name,
          templateId: template?.id,
          message,
          channel: "WhatsApp",
          status: schedule === "later" ? "Scheduled" : "Active",
          runAt: schedule === "later" ? new Date(runAt).toISOString() : null,
          media,
        },
      });
      setLaunched(payload.data);
    } catch (err) {
      setError(err.message || "Could not create the campaign");
    } finally {
      setSubmitting(false);
    }
  };

  if (launched) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 backdrop-blur-sm">
        <div className="w-full max-w-md rounded-md bg-white p-8 text-center shadow-2xl">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#E7F3FF] text-[#1877F2]">
            <Icon name="check" size={30} />
          </div>
          <h2 className="mt-5 text-xl font-bold">Campaign is ready!</h2>
          <p className="mt-2 text-sm leading-6 text-[#65676b]">
            {launched.status === "Scheduled"
              ? `${launched.name} is scheduled for ${launched.time}. It sends when WhatsApp is connected.`
              : `${launched.name} will send to saved contacts with a phone number. If WhatsApp is not linked yet, it waits until you connect.`}
          </p>
          <button onClick={onCreated || onClose} className="primary-btn mt-6 w-full justify-center">
            View campaigns
          </button>
        </div>
      </div>
    );
  }

  const preview = previewMessage(message, settings?.profile);

  const onFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const payload = await upload("/api/campaigns/media", file);
      setMedia(payload.data);
    } catch (err) {
      setError(err.message || "Could not upload the attachment");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 backdrop-blur-sm sm:items-center sm:p-5">
      <div className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-md">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#eceef2] bg-white px-5 py-4 sm:px-7">
          <div>
            <p className="text-[11px] font-medium text-[#1877F2]">Step {step} of 3</p>
            <h2 className="mt-1 text-lg font-semibold tracking-[-0.02em]">Create campaign</h2>
          </div>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-md bg-[#f7f8fa] text-[#65676b]">
            <Icon name="close" size={17} />
          </button>
        </div>
        <div className="flex gap-2 px-5 pt-5 sm:px-7">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-[#1877F2]" : "bg-slate-100"}`} />
          ))}
        </div>
        <div className="p-5 sm:p-7">
          {step === 1 && (
            <div>
              <h3 className="section-title">Campaign details</h3>
              <p className="section-subtitle">Name your campaign and select your audience.</p>
              <div className="mt-6 space-y-5">
                <label className="field-label">
                  Campaign name
                  <input className="input mt-2" value={name} onChange={(event) => setName(event.target.value)} />
                </label>
                <label className="field-label">
                  Audience
                  <select className="input mt-2" value={audience?.id || ""} onChange={(event) => setAudienceId(event.target.value)}>
                    {audiences.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} · {formatCount(item.contacts)} contacts
                      </option>
                    ))}
                  </select>
                </label>
                {audience && (
                  <div className="rounded-md border border-[#CCDFFF] bg-[#EBF5FF] p-4">
                    <div className="flex gap-3">
                      <Icon name="users" className="text-[#1877F2]" />
                      <div>
                        <p className="text-xs font-semibold text-[#1c1e21]">
                          {formatCount(audience.contacts)} people will receive this campaign
                        </p>
                        <p className="mt-1 text-[10px] text-[#65676b]">
                          {audience.contacts
                            ? `${formatCount(audience.verified)} have a phone number and can receive this campaign`
                            : "Save leads with a phone number before this campaign can send"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <h3 className="section-title">Write your message</h3>
              <p className="section-subtitle">Choose a template and personalize it.</p>
              <div className="mt-5 grid gap-5 md:grid-cols-[1fr_240px]">
                <div>
                  <label className="field-label">
                    Template
                    <select className="input mt-2" value={template?.id || ""} onChange={(event) => setTemplateId(event.target.value)}>
                      {templateList.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field-label mt-5 block">
                    Message
                    <textarea className="input mt-2 min-h-40 resize-none leading-6" value={message} onChange={(event) => setMessage(event.target.value)} />
                  </label>
                  <div className="mt-2 flex justify-between text-[10px] text-[#8a8d91]">
                    <span>Variables: first_name, company</span>
                    <span>{message.length} / 1,024</span>
                  </div>
                  <label className="field-label mt-5 block">
                    Attachment
                    <input
                      className="mt-2 block w-full text-xs text-[#65676b]"
                      type="file"
                      accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx"
                      onChange={onFile}
                    />
                  </label>
                  {uploading && <p className="mt-2 text-xs text-[#65676b]">Uploading…</p>}
                  {media && (
                    <div className="mt-2 flex items-center justify-between rounded-md bg-[#f7f8fa] px-3 py-2 text-xs">
                      <span className="truncate pr-3">
                        {media.kind}: {media.originalName}
                      </span>
                      <button type="button" onClick={() => setMedia(null)} className="font-semibold text-[#1877F2]">
                        Remove
                      </button>
                    </div>
                  )}
                  {error && <p className="mt-4 text-sm text-[#c95665]">{error}</p>}
                </div>
                <div>
                  <p className="field-label mb-2">Preview</p>
                  <div className="rounded-2xl bg-[#f7f8fa] p-4">
                    <div className="rounded-2xl rounded-tl-md bg-[#E7F3FF] p-3">
                      {media?.kind === "image" && (
                        <img src={`${API_BASE}${media.url}`} alt="" className="mb-2 max-h-32 w-full rounded-lg object-cover" />
                      )}
                      {media && media.kind !== "image" && (
                        <p className="mb-2 text-[10px] font-semibold text-[#1877F2]">
                          {media.kind}: {media.originalName}
                        </p>
                      )}
                      <p className="whitespace-pre-line text-[12px] leading-5 text-[#1c1e21]">{preview || "Attachment only"}</p>
                      <p className="mt-2 text-right text-[10px] text-[#8a8d91]">10:42 AM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <h3 className="section-title">Review & schedule</h3>
              <p className="section-subtitle">Confirm the details before launching.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  ["Campaign", name],
                  ["Audience", audience ? `${formatCount(audience.contacts)} contacts` : "—"],
                  ["Template", template?.title || "—"],
                  ["Attachment", media?.originalName || "None"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-md bg-[#f7f8fa] p-4">
                    <p className="text-[10px] text-[#8a8d91]">{label}</p>
                    <p className="mt-1 text-xs font-semibold text-[#1c1e21]">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => setSchedule("now")}
                  className={`rounded-2xl border p-4 text-left ${schedule === "now" ? "border-[#1877F2] bg-[#E7F3FF]" : "border-[#eceef2] hover:bg-[#f7f8fa]"}`}
                >
                  <p className={`text-[13px] font-semibold ${schedule === "now" ? "text-[#1877F2]" : "text-[#1c1e21]"}`}>Send now</p>
                  <p className="mt-1 text-[11px] text-[#65676b]">Start immediately</p>
                </button>
                <button
                  onClick={() => setSchedule("later")}
                  className={`rounded-2xl border p-4 text-left ${schedule === "later" ? "border-[#1877F2] bg-[#E7F3FF]" : "border-[#eceef2] hover:bg-[#f7f8fa]"}`}
                >
                  <p className={`text-[13px] font-semibold ${schedule === "later" ? "text-[#1877F2]" : "text-[#1c1e21]"}`}>Schedule for later</p>
                  <p className="mt-1 text-[11px] text-[#65676b]">Choose a date and time</p>
                </button>
              </div>
              {schedule === "later" && (
                <label className="field-label mt-4 block">
                  Send time
                  <input className="input mt-2" type="datetime-local" value={runAt} onChange={(event) => setRunAt(event.target.value)} />
                </label>
              )}
              {error && <p className="mt-4 text-sm text-[#c95665]">{error}</p>}
            </div>
          )}
        </div>
        <div className="sticky bottom-0 flex items-center justify-between border-t border-[#eceef2] bg-white px-5 py-4 sm:px-7">
          <button onClick={() => (step === 1 ? onClose() : setStep(step - 1))} className="secondary-btn">
            {step === 1 ? "Cancel" : "Back"}
          </button>
          <button
            onClick={() => (step < 3 ? setStep(step + 1) : launch())}
            disabled={submitting || uploading || (step === 1 && !name) || (step >= 2 && !String(message || "").trim() && !media)}
            className="primary-btn"
          >
            {step === 3 ? (submitting ? "Launching…" : "Launch campaign") : "Continue"}
            <Icon name="arrow" size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CampaignModal;
