import { FaBookOpen } from "react-icons/fa6";

function Module({ section = 1, number, title, button = "СПРАВОЧНИК", color = "bg-[#58cc02]", onClick }) {
  return (
    <div className={`flex items-center justify-between gap-[16px] rounded-[16px] border-b-[4px] border-black/20 p-[20px] text-white ${color}`}>
      <div>
        <p className="mb-[4px] text-[13px] font-extrabold uppercase tracking-wider text-white/80">
          РАЗДЕЛ {section}, МОДУЛЬ {number}
        </p>
        <h2 className="text-[22px] font-black leading-tight">{title}</h2>
      </div>
      <button
        onClick={onClick}
        className="flex shrink-0 cursor-pointer items-center gap-[8px] rounded-[12px] border-[2px] border-black/15 border-b-[4px] bg-black/10 px-[16px] py-[12px] text-[13px] font-extrabold uppercase tracking-wider text-white transition-all hover:bg-black/15 active:translate-y-[2px] active:border-b-[2px]"
      >
        <FaBookOpen className="text-[16px]" />
        <span>{button}</span>
      </button>
    </div>
  );
}

export default Module;
