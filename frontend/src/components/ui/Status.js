export function Status({ value }) {
  const styles = {
    Active: "text-[#31A24C] bg-[#E7F6ED]",
    Completed: "text-[#1877F2] bg-[#E7F3FF]",
    Scheduled: "text-[#B76E00] bg-[#FFF8EE]",
    Paused: "text-[#65676B] bg-[#F0F2F5]",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${styles[value] || styles.Paused}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {value}
    </span>
  );
}

export default Status;
