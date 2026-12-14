const AVATAR_COLORS = [
  "bg-[#efe9ff] text-[#7559c9]",
  "bg-[#e1f7ef] text-[#16875e]",
  "bg-[#fff0da] text-[#bf7414]",
  "bg-[#e4efff] text-[#3878c8]",
  "bg-[#ffe7ea] text-[#c95665]",
];

export const TEMPLATE_TONES = {
  blue: "bg-[#E7F3FF] text-[#1877F2]",
  indigo: "bg-[#e8f0ff] text-[#4273c6]",
  amber: "bg-[#fff2dd] text-[#b66e18]",
  violet: "bg-[#f0eaff] text-[#7859c4]",
};

export function axisCount(value) {
  const number = Number(value) || 0;
  if (Math.abs(number) >= 1000) {
    const digits = Math.abs(number) >= 10000 ? 0 : 1;
    return `${(number / 1000).toFixed(digits)}k`;
  }
  return String(Math.round(number));
}

export function formatCount(value) {
  if (value === null || value === undefined || value === "") return "—";
  const number = Number(value);
  if (Number.isNaN(number)) return String(value);
  return number.toLocaleString();
}

export function campaignStat(campaign, key, { percent = false } = {}) {
  if (campaign.status === "Scheduled") return "—";
  const value = campaign[key];
  if (value === null || value === undefined || value === "") return "—";
  return percent ? `${value}%` : formatCount(value);
}

export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export function avatarColor(index) {
  return AVATAR_COLORS[index % AVATAR_COLORS.length];
}

export function sliceByRange(rows = [], range) {
  if (range === "7d") return rows.slice(-7);
  if (range === "14d") return rows.slice(-14);
  return rows;
}

export function healthCopy(score) {
  const number = Number(score);
  if (score == null || score === "" || !Number.isFinite(number)) {
    return { label: "No sends yet", note: "Health shows up after the first campaign send." };
  }
  if (number >= 90) return { label: "Excellent", note: "Your account is in great standing." };
  if (number >= 75) return { label: "Good", note: "Your account is healthy." };
  if (number >= 50) return { label: "Fair", note: "Watch delivery quality this week." };
  return { label: "Poor", note: "Review your messaging quality before the next send." };
}

export function previewMessage(text, profile) {
  const firstName = profile?.firstName || "there";
  return String(text || "")
    .split("{{first_name}}").join(firstName)
    .split("{{company}}").join("your company")
    .split("{{order_id}}").join("1042");
}
