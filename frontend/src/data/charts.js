import { FB_BLUE, FB_BLUE_LIGHT, FB_BLUE_SOFT } from "../constants/theme";

export const activityData = [
  { date: "May 19", sent: 980, read: 720, replied: 140 },
  { date: "May 20", sent: 1120, read: 860, replied: 168 },
  { date: "May 21", sent: 1340, read: 1040, replied: 210 },
  { date: "May 22", sent: 1180, read: 910, replied: 188 },
  { date: "May 23", sent: 1520, read: 1210, replied: 246 },
  { date: "May 24", sent: 1410, read: 1120, replied: 230 },
  { date: "May 25", sent: 1680, read: 1380, replied: 290 },
  { date: "May 26", sent: 1590, read: 1290, replied: 265 },
  { date: "May 27", sent: 1820, read: 1490, replied: 312 },
  { date: "May 28", sent: 1710, read: 1410, replied: 298 },
  { date: "May 29", sent: 1950, read: 1620, replied: 340 },
  { date: "May 30", sent: 1880, read: 1560, replied: 325 },
  { date: "May 31", sent: 2140, read: 1780, replied: 380 },
];

export const performanceData = [
  { name: "Delivered", value: 17968, color: FB_BLUE },
  { name: "Read", value: 15221, color: FB_BLUE_LIGHT },
  { name: "Replied", value: 3482, color: FB_BLUE_SOFT },
];

export const leadSourceBars = [
  { day: "Mon", leads: 56 },
  { day: "Tue", leads: 84 },
  { day: "Wed", leads: 42 },
  { day: "Thu", leads: 68 },
  { day: "Fri", leads: 91 },
  { day: "Sat", leads: 64 },
  { day: "Sun", leads: 76 },
];

export const leadSourceBreakdown = [
  { name: "Lead finder", value: 548, pct: "52%" },
  { name: "CSV import", value: 306, pct: "29%" },
  { name: "Manual", value: 198, pct: "19%" },
];

export const sendTimeHeatmap = [
  [0.2, 0.35, 0.55, 0.7, 0.45, 0.25, 0.15],
  [0.3, 0.5, 0.75, 0.85, 0.6, 0.35, 0.2],
  [0.4, 0.65, 0.9, 1, 0.8, 0.4, 0.25],
  [0.35, 0.55, 0.7, 0.75, 0.65, 0.35, 0.2],
  [0.25, 0.4, 0.5, 0.55, 0.45, 0.3, 0.15],
];

export const campaignCompareData = [
  { name: "Summer sale", sent: 2480, read: 2098, replied: 412 },
  { name: "Demo follow-up", sent: 1208, read: 955, replied: 188 },
  { name: "Webinar invite", sent: 980, read: 742, replied: 156 },
  { name: "Re-engage", sent: 876, read: 598, replied: 94 },
];

export const channelMixData = [
  { name: "WhatsApp", value: 48, color: FB_BLUE },
  { name: "Messenger", value: 22, color: FB_BLUE_LIGHT },
  { name: "Instagram", value: 18, color: FB_BLUE_SOFT },
  { name: "Email", value: 12, color: "#D0D7DE" },
];

export const conversionFunnelData = [
  { stage: "Impressions", value: 84200, fill: FB_BLUE },
  { stage: "Clicks", value: 12640, fill: FB_BLUE_LIGHT },
  { stage: "Leads", value: 3180, fill: FB_BLUE_SOFT },
  { stage: "Qualified", value: 1096, fill: "#6BA6F5" },
  { stage: "Converted", value: 412, fill: "#A8C7FA" },
];

export const regionData = [
  { region: "United States", leads: 420, rate: 86 },
  { region: "United Kingdom", leads: 268, rate: 81 },
  { region: "Canada", leads: 194, rate: 79 },
  { region: "Singapore", leads: 156, rate: 84 },
  { region: "Australia", leads: 132, rate: 77 },
];

export const audienceGrowthData = [
  { month: "Jan", contacts: 2200, verified: 1800 },
  { month: "Feb", contacts: 2580, verified: 2140 },
  { month: "Mar", contacts: 3010, verified: 2560 },
  { month: "Apr", contacts: 3520, verified: 3010 },
  { month: "May", contacts: 4180, verified: 3680 },
  { month: "Jun", contacts: 4892, verified: 4328 },
];

export const spendResultsData = [
  { week: "W1", spend: 420, leads: 88 },
  { week: "W2", spend: 510, leads: 112 },
  { week: "W3", spend: 460, leads: 96 },
  { week: "W4", spend: 620, leads: 148 },
  { week: "W5", spend: 580, leads: 132 },
  { week: "W6", spend: 710, leads: 176 },
];

export const qualityRadarData = [
  { metric: "Delivery", score: 97 },
  { metric: "Read", score: 83 },
  { metric: "Reply", score: 62 },
  { metric: "Click", score: 71 },
  { metric: "Convert", score: 54 },
  { metric: "Retention", score: 68 },
];
