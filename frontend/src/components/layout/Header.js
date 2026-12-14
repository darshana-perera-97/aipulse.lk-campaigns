import { Icon } from "../ui/Icon";
import { initials } from "../../api/format";

export function Header({ title, subtitle, onMenu, onCreate, profile }) {
  const name = profile ? `${profile.firstName} ${profile.lastName}`.trim() : "";
  return (
    <header className="glass-header">
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-7 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button onClick={onMenu} className="icon-btn shrink-0 lg:hidden">
            <Icon name="menu" size={17} />
          </button>
          <div className="min-w-0">
            <div className="mb-0.5 flex items-center gap-2">
              <h1 className="truncate text-[20px] font-semibold tracking-[-0.04em] text-[#1c1e21] md:text-[22px]">{title}</h1>
              <span className="hidden rounded-full bg-[#E7F3FF] px-2 py-0.5 text-[10px] font-semibold text-[#1877F2] sm:inline">Live</span>
            </div>
            <p className="hidden truncate text-[12px] text-[#8a8d91] sm:block">{subtitle}</p>
          </div>
        </div>
        <div className="mx-4 hidden flex-1 justify-center lg:flex">
          <label className="search-field">
            <Icon name="search" size={15} />
            <input className="w-full bg-transparent text-[13px] text-[#1c1e21] outline-none placeholder:text-[#8a8d91]" placeholder="Search campaigns, leads, templates…" />
            <kbd className="rounded-md border border-[#eceef2] bg-[#f7f8fa] px-1.5 py-0.5 text-[10px] font-medium text-[#8a8d91]">⌘K</kbd>
          </label>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button className="icon-btn relative">
            <Icon name="bell" size={16} />
            <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#1877F2]" />
          </button>
          {onCreate && (
            <button onClick={onCreate} className="primary-btn hidden sm:inline-flex">
              <Icon name="plus" size={15} />
              Create
            </button>
          )}
          <div className="ml-1 hidden items-center gap-2 rounded-full border border-[#e6e8ec] bg-white/80 py-1 pl-1 pr-3 sm:flex">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-[#E7F3FF] text-[11px] font-semibold text-[#1877F2]">
              {initials(name)}
            </div>
            <div className="hidden xl:block">
              <p className="text-[12px] font-medium leading-tight text-[#1c1e21]">{name}</p>
              <p className="text-[10px] text-[#8a8d91]">{profile?.roleLabel || "Ad account"}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
