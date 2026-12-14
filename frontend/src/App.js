import { useMemo, useState } from "react";
import { Header, Sidebar, CopyrightBar } from "./components/layout";
import { Icon } from "./components/ui/Icon";
import CampaignModal from "./components/CampaignModal";
import {
  Dashboard,
  Campaigns,
  LeadFinder,
  Contacts,
  Templates,
  Analytics,
  WhatsApp,
  Settings,
} from "./pages";
import { pageMeta } from "./data/mock";

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [campaignOpen, setCampaignOpen] = useState(false);
  const [title, subtitle] = useMemo(() => pageMeta[page] || pageMeta.Dashboard, [page]);
  const canCreate = ["Dashboard", "Campaigns", "Templates"].includes(page);

  return (
    <div className="min-h-screen bg-[#f3f5f8] text-[#1c1e21]">
      <Sidebar page={page} setPage={setPage} open={menuOpen} setOpen={setMenuOpen} />
      <div className="flex min-h-screen flex-col lg:pl-[248px]">
        <main className="relative flex min-h-screen min-w-0 flex-1 flex-col">
          <Header
            title={title}
            subtitle={subtitle}
            onMenu={() => setMenuOpen(true)}
            onCreate={canCreate ? () => setCampaignOpen(true) : undefined}
          />
          <div className="flex-1">
            {page === "Dashboard" && <Dashboard setPage={setPage} openCampaign={() => setCampaignOpen(true)} />}
            {page === "Campaigns" && <Campaigns openCampaign={() => setCampaignOpen(true)} />}
            {page === "Lead finder" && <LeadFinder setPage={setPage} />}
            {page === "Contacts" && <Contacts />}
            {page === "Templates" && <Templates openCampaign={() => setCampaignOpen(true)} />}
            {page === "Analytics" && <Analytics />}
            {page === "WhatsApp" && <WhatsApp />}
            {page === "Settings" && <Settings />}
          </div>
          <CopyrightBar />
          {canCreate && (
            <button onClick={() => setCampaignOpen(true)} className="fab">
              <Icon name="plus" size={16} />
              Create
            </button>
          )}
        </main>
      </div>
      {campaignOpen && <CampaignModal onClose={() => setCampaignOpen(false)} />}
    </div>
  );
}
