import { useState } from "react";
import { Icon } from "./ui/Icon";

export function CampaignModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [launched, setLaunched] = useState(false);
  if (launched) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 backdrop-blur-sm">
        <div className="w-full max-w-md rounded-md bg-white p-8 text-center shadow-2xl">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#E7F3FF] text-[#1877F2]">
            <Icon name="check" size={30} />
          </div>
          <h2 className="mt-5 text-xl font-bold">Campaign is ready!</h2>
          <p className="mt-2 text-sm leading-6 text-[#65676b]">Your campaign has been scheduled for June 8 at 10:00 AM.</p>
          <button onClick={onClose} className="primary-btn mt-6 w-full justify-center">
            View campaigns
          </button>
        </div>
      </div>
    );
  }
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
                  <input className="input mt-2" defaultValue="June webinar invitation" />
                </label>
                <label className="field-label">
                  Audience
                  <select className="input mt-2">
                    <option>Marketing leaders · 1,248 contacts</option>
                    <option>Warm prospects · 2,480 contacts</option>
                    <option>SaaS founders · 864 contacts</option>
                  </select>
                </label>
                <div className="rounded-md border border-[#CCDFFF] bg-[#EBF5FF] p-4">
                  <div className="flex gap-3">
                    <Icon name="users" className="text-[#1877F2]" />
                    <div>
                      <p className="text-xs font-semibold text-[#1c1e21]">1,248 people will receive this campaign</p>
                      <p className="mt-1 text-[10px] text-[#65676b]">1,203 have a verified WhatsApp number</p>
                    </div>
                  </div>
                </div>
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
                    <select className="input mt-2">
                      <option>Webinar reminder</option>
                      <option>New product announcement</option>
                    </select>
                  </label>
                  <label className="field-label mt-5 block">
                    Message
                    <textarea
                      className="input mt-2 min-h-40 resize-none leading-6"
                      defaultValue={"Hi {{first_name}} 👋\n\nJoin us for a live session on scaling your growth with WhatsApp.\n\nSave your spot below!"}
                    />
                  </label>
                  <div className="mt-2 flex justify-between text-[10px] text-[#8a8d91]">
                    <span>Variables: first_name</span>
                    <span>148 / 1,024</span>
                  </div>
                </div>
                <div>
                  <p className="field-label mb-2">Preview</p>
                  <div className="rounded-2xl bg-[#f7f8fa] p-4">
                    <div className="rounded-2xl rounded-tl-md bg-[#E7F3FF] p-3">
                      <p className="text-[12px] leading-5 text-[#1c1e21]">
                        Hi Jordan 👋
                        <br />
                        <br />
                        Join us for a live session on scaling your growth with WhatsApp.
                        <br />
                        <br />
                        Save your spot below!
                      </p>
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
                  ["Campaign", "June webinar invitation"],
                  ["Audience", "1,248 contacts"],
                  ["Template", "Webinar reminder"],
                  ["Estimated credits", "1,203 credits"],
                ].map(([a, b]) => (
                  <div key={a} className="rounded-md bg-[#f7f8fa] p-4">
                    <p className="text-[10px] text-[#8a8d91]">{a}</p>
                    <p className="mt-1 text-xs font-semibold text-[#1c1e21]">{b}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button className="rounded-2xl border border-[#1877F2] bg-[#E7F3FF] p-4 text-left">
                  <p className="text-[13px] font-semibold text-[#1877F2]">Send now</p>
                  <p className="mt-1 text-[11px] text-[#65676b]">Start immediately</p>
                </button>
                <button className="rounded-2xl border border-[#eceef2] p-4 text-left hover:bg-[#f7f8fa]">
                  <p className="text-[13px] font-semibold text-[#1c1e21]">Schedule for later</p>
                  <p className="mt-1 text-[11px] text-[#65676b]">Choose a date and time</p>
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="sticky bottom-0 flex items-center justify-between border-t border-[#eceef2] bg-white px-5 py-4 sm:px-7">
          <button onClick={() => (step === 1 ? onClose() : setStep(step - 1))} className="secondary-btn">
            {step === 1 ? "Cancel" : "Back"}
          </button>
          <button onClick={() => (step < 3 ? setStep(step + 1) : setLaunched(true))} className="primary-btn">
            {step === 3 ? "Launch campaign" : "Continue"}
            <Icon name="arrow" size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CampaignModal;
