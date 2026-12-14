export const navSections = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", icon: "home" },
      { label: "Campaigns", icon: "send" },
      { label: "Analytics", icon: "chart" },
    ],
  },
  {
    label: "Audience",
    items: [
      { label: "Lead finder", icon: "search" },
      { label: "Contacts", icon: "users" },
    ],
  },
  {
    label: "Channels",
    items: [
      { label: "Templates", icon: "file" },
      { label: "WhatsApp", icon: "message" },
    ],
  },
];

export const pageMeta = {
  Dashboard: ["Dashboard", "Welcome back"],
  Campaigns: ["Campaigns", "Create, schedule and track your outreach"],
  "Lead finder": ["Lead finder", "Discover verified prospects for your next campaign"],
  Contacts: ["Contacts", "Manage your audiences and customer lists"],
  Templates: ["Message templates", "Create reusable, WhatsApp-approved messages"],
  Analytics: ["Analytics", "Understand what drives replies and conversions"],
  WhatsApp: ["WhatsApp account", "Manage your connected business number"],
  Settings: ["Settings", "Manage your account and workspace preferences"],
};
