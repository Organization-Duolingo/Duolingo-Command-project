import { FaBookOpen } from "react-icons/fa6";

function Module({
  section = 1,
  number,
  title,
  button = "СПРАВОЧНИК",
  color = "bg-[#58cc02]",
  onClick,
}) {
  return (
    <div className={`flex items-center justify-between gap-4 rounded-2xl border-b-4 border-black/20 p-5 text-white ${color}`}>

      <div>
        <p className="mb-1 text-xs font-bold uppercase opacity-80">
          РАЗДЕЛ {section}, МОДУЛЬ {number}
        </p>
        <h2 className="text-xl font-black">{title}</h2>
      </div>

      <button
        onClick={onClick}
        className="flex cursor-pointer items-center gap-2 rounded-xl border-2 border-b-4 border-black/15 bg-black/10 px-4 py-3 text-xs font-bold uppercase transition active:translate-y-0.5"
      >
        <FaBookOpen className="text-base" />
        <span>{button}</span>
      </button>

    </div>
  );
}

export default Module;
