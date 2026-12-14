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


export const campaigns = [
  { name: "Summer sale launch", segment: "Warm prospects", sent: "2,480", delivered: "98.2%", read: "84.6%", status: "Active", time: "Now" },
  { name: "Product demo follow-up", segment: "SaaS founders", sent: "1,208", delivered: "97.4%", read: "79.1%", status: "Completed", time: "May 22" },
  { name: "June webinar invite", segment: "Marketing leaders", sent: "—", delivered: "—", read: "—", status: "Scheduled", time: "Jun 08" },
  { name: "Re-engage inactive leads", segment: "Cold leads", sent: "876", delivered: "93.8%", read: "68.2%", status: "Paused", time: "May 19" },
];


export const leads = [
  { name: "Sofia Martinez", role: "Head of Growth", company: "Novalabs", place: "Austin, US", score: 96, initials: "SM", color: "bg-[#efe9ff] text-[#7559c9]" },
  { name: "Noah Williams", role: "Marketing Director", company: "Clarity AI", place: "London, UK", score: 92, initials: "NW", color: "bg-[#e1f7ef] text-[#16875e]" },
  { name: "Maya Patel", role: "Founder & CEO", company: "Goodwork", place: "Toronto, CA", score: 89, initials: "MP", color: "bg-[#fff0da] text-[#bf7414]" },
  { name: "Liam Chen", role: "Revenue Operations", company: "Scalegrid", place: "Singapore", score: 87, initials: "LC", color: "bg-[#e4efff] text-[#3878c8]" },
  { name: "Emma Brooks", role: "Sales Manager", company: "Acme Cloud", place: "New York, US", score: 84, initials: "EB", color: "bg-[#ffe7ea] text-[#c95665]" },
];


export const templates = [
  {
    title: "New product announcement",
    tag: "Marketing",
    text: "Hey {{first_name}}! We’ve just launched something we think you’ll love. Want a quick look?",
    color: "bg-[#E7F3FF] text-[#1877F2]",
  },
  {
    title: "Webinar reminder",
    tag: "Utility",
    text: "Hi {{first_name}}, a quick reminder that our live session starts tomorrow at 10 AM.",
    color: "bg-[#e8f0ff] text-[#4273c6]",
  },
  {
    title: "Re-engagement offer",
    tag: "Marketing",
    text: "It’s been a while! Here’s 20% off to welcome you back. Use code WELCOME20.",
    color: "bg-[#fff2dd] text-[#b66e18]",
  },
  {
    title: "Demo follow-up",
    tag: "Sales",
    text: "Thanks for your time today, {{first_name}}. Any questions about how we can help {{company}}?",
    color: "bg-[#f0eaff] text-[#7859c4]",
  },
  {
    title: "Order confirmation",
    tag: "Utility",
    text: "Your order #{{order_id}} is confirmed. We’ll let you know as soon as it’s on the way.",
    color: "bg-[#e8f0ff] text-[#4273c6]",
  },
  {
    title: "Event invitation",
    tag: "Marketing",
    text: "You’re invited! Join the brightest minds in growth for an evening of ideas and connections.",
    color: "bg-[#E7F3FF] text-[#1877F2]",
  },
];


export const pageMeta = {
  Dashboard: ["Dashboard", "Welcome back, Jordan"],
  Campaigns: ["Campaigns", "Create, schedule and track your outreach"],
  "Lead finder": ["Lead finder", "Discover verified prospects for your next campaign"],
  Contacts: ["Contacts", "Manage your audiences and customer lists"],
  Templates: ["Message templates", "Create reusable, WhatsApp-approved messages"],
  Analytics: ["Analytics", "Understand what drives replies and conversions"],
  WhatsApp: ["WhatsApp account", "Manage your connected business number"],
  Settings: ["Settings", "Manage your account and workspace preferences"],
};
