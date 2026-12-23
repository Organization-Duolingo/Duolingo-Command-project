import {
  FaGraduationCap,
  FaVolumeHigh,
  FaDumbbell,
  FaTrophy,
  FaBullseye,
  FaStore,
  FaUser,
  FaRightLeft,
  FaKiwiBird,
} from "react-icons/fa6";
import { NavLink } from "react-router-dom";

const menu = [
  { name: "Обучение", to: "/home", icon: <FaGraduationCap className="text-[#58cc02]" /> },
  { name: "Звуки", to: "/home/voice", icon: <FaVolumeHigh className="text-[#1cb0f6]" /> },
  { name: "Тренировка", to: "/home/trenirovka", icon: <FaDumbbell className="text-[#ff9600]" /> },
  { name: "Рейтинги", to: "/home/reytinglar", icon: <FaTrophy className="text-[#ffc800]" /> },
  { name: "Задания", to: "/home/vazifalar", icon: <FaBullseye className="text-[#ff4b4b]" />, count: 2 },
  { name: "Магазин", to: "/home/shop", icon: <FaStore className="text-[#ce82ff]" /> },
  { name: "Профиль", to: "/home/profil", icon: <FaUser className="text-[#1cb0f6]" /> },
];

function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-fit w-full flex-col border-b-[2px] border-[#e5e5e5] bg-white px-[16px] py-[20px] md:h-screen md:w-[256px] md:border-b-0 md:border-r-[2px]">
      <div className="mb-[28px] flex items-center gap-[10px] px-[12px] text-[26px] font-black tracking-tight text-[#58cc02]">
        <FaKiwiBird className="text-[30px]" />
        <span>DuoLingua</span>
      </div>

      <nav className="flex flex-col gap-[8px]">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            end={item.to === "/home"}
            className={({ isActive }) =>
              `flex items-center gap-[14px] rounded-[12px] border-[2px] px-[14px] py-[11px] text-[14px] font-extrabold uppercase tracking-wider transition-all ${
                isActive
                  ? "border-[#84d8ff] bg-[#ddf4ff] text-[#1cb0f6]"
                  : "border-transparent text-[#777777] hover:bg-[#f7f7f7]"
              }`
            }
          >
            <span className="text-[22px]">{item.icon}</span>
            <span>{item.name}</span>
            {item.count > 0 && (
              <span className="ml-auto flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#ff4b4b] text-[12px] font-black text-white">
                {item.count}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-[20px] flex cursor-pointer items-center gap-[12px] rounded-[14px] border-[2px] border-[#e5e5e5] border-b-[4px] p-[12px] transition-all hover:bg-[#f7f7f7] active:translate-y-[2px] active:border-b-[2px] md:mt-auto">
        <span className="flex h-[32px] w-[42px] items-center justify-center rounded-[8px] bg-[#1cb0f6] text-[13px] font-black text-white">
          EN
        </span>
        <div>
          <p className="text-[14px] font-extrabold text-[#3c3c3c]">Английский</p>
          <p className="text-[12px] font-bold text-[#afafaf]">Уровень A1</p>
        </div>
        <FaRightLeft className="ml-auto text-[#afafaf]" />
      </div>
    </aside>
  );
}

export default Sidebar;
