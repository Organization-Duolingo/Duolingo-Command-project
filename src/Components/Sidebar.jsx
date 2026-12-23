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
    <aside className="sticky top-0 flex h-fit w-full flex-col border-b-2 border-[#e5e5e5] bg-white px-4 py-5 md:h-screen md:w-64 md:border-b-0 md:border-r-2">
      <div className="mb-7 flex items-center gap-2.5 px-3 text-2xl font-black text-[#58cc02]">
        <FaKiwiBird className="text-3xl" />
        <span>DuoLingua</span>
      </div>

      <nav className="flex flex-col gap-2">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            end={item.to === "/home"}
            className={({ isActive }) =>
              `flex items-center gap-3.5 rounded-xl border-2 px-3.5 py-2.5 text-sm font-extrabold uppercase transition ${isActive
                ? "border-[#84d8ff] bg-[#ddf4ff] text-[#1cb0f6]"
                : "border-transparent text-[#777777] hover:bg-[#f7f7f7]"
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
            {item.count > 0 && (
              <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#ff4b4b] text-xs font-black text-white">
                {item.count}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-5 flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-b-4 border-[#e5e5e5] p-3 transition hover:bg-[#f7f7f7] active:translate-y-0.5 md:mt-auto">
        <span className="flex h-8 w-10 items-center justify-center rounded-lg bg-[#1cb0f6] text-xs font-black text-white">
          EN
        </span>
        <div>
          <p className="text-sm font-extrabold text-[#3c3c3c]">Английский</p>
          <p className="text-xs font-bold text-[#afafaf]">Уровень A1</p>
        </div>
        <FaRightLeft className="ml-auto text-[#afafaf]" />
      </div>
    </aside>
  );
}

export default Sidebar;
