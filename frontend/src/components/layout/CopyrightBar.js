export function CopyrightBar() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-[#e6e8ec] bg-white/70 px-4 py-3 backdrop-blur-sm md:px-7 lg:px-8">
      <div className="flex flex-col gap-2 text-[11px] text-[#8a8d91] sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Ads Manager. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-4">
          <button className="transition hover:text-[#1877F2]">Privacy</button>
          <button className="transition hover:text-[#1877F2]">Terms</button>
          <button className="transition hover:text-[#1877F2]">Help Center</button>
        </div>
      </div>
    </footer>
  );
}

export default CopyrightBar;
