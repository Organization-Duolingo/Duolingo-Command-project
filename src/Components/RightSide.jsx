import {
  FaBullseye,
  FaFire,
  FaGem,
  FaHeart,
  FaBolt,
  FaWandMagicSparkles,
  FaMedal,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

const users = [
  { place: 1, name: "Алина М.", xp: 840 },
  { place: 2, name: "Тимур К.", xp: 790 },
  { place: 4, name: "Вы", xp: 725, me: true },
];

const tasks = [
  { name: "Заработать 50 XP", now: 35, all: 50, icon: <FaBolt className="text-[#ffc800]" />, color: "bg-[#58cc02]" },
  { name: "2 урока без ошибок", now: 1, all: 2, icon: <FaBullseye className="text-[#ff4b4b]" />, color: "bg-[#ffc800]" },
];

function Card({ title, right, to, children }) {
  return (
    <div className="rounded-[16px] border-[2px] border-[#e5e5e5] bg-white p-[18px]">
      <div className="mb-[14px] flex items-center justify-between">
        <h3 className="text-[17px] font-extrabold text-[#3c3c3c]">{title}</h3>
        {to ? (
          <Link to={to} className="text-[13px] font-extrabold uppercase tracking-wide text-[#1cb0f6] hover:text-[#1899d6]">
            {right}
          </Link>
        ) : (
          <span className="text-[13px] font-extrabold text-[#1cb0f6]">{right}</span>
        )}
      </div>
      {children}
    </div>
  );
}

function RightSide() {
  return (
    <aside className="sticky top-0 flex h-fit w-full flex-col gap-[20px] px-[16px] py-[24px] md:w-[340px]">
      <div className="flex items-center justify-around rounded-[14px] px-[8px] py-[6px] text-[15px] font-extrabold">
        <span className="flex cursor-pointer items-center gap-[8px] rounded-[10px] px-[10px] py-[6px] text-[#ff9600] hover:bg-[#f7f7f7]">
          <FaFire className="text-[20px]" /> 14
        </span>
        <span className="flex cursor-pointer items-center gap-[8px] rounded-[10px] px-[10px] py-[6px] text-[#1cb0f6] hover:bg-[#f7f7f7]">
          <FaGem className="text-[20px]" /> 1 420
        </span>
        <span className="flex cursor-pointer items-center gap-[8px] rounded-[10px] px-[10px] py-[6px] text-[#ff4b4b] hover:bg-[#f7f7f7]">
          <FaHeart className="text-[20px]" /> 5
        </span>
      </div>

      <Card title="Золотая лига" right="РЕЙТИНГ" to="/home/reytinglar">
        <div className="mb-[14px] flex items-center gap-[12px] rounded-[12px] bg-[#fff8e6] p-[12px] text-[13px] font-semibold text-[#4b4b4b]">
          <FaMedal className="shrink-0 text-[32px] text-[#ffc800]" />
          <p className="leading-snug">Вы на 4-м месте! Продолжайте, чтобы перейти в Сапфировую лигу.</p>
        </div>
        <div className="flex flex-col gap-[6px] text-[14px]">
          {users.map((user) => (
            <div
              key={user.name}
              className={`flex items-center justify-between rounded-[10px] px-[10px] py-[8px] ${
                user.me ? "bg-[#d7ffb8] font-extrabold text-[#58a700]" : "font-bold text-[#4b4b4b]"
              }`}
            >
              <span>{user.place}. {user.name}</span>
              <span>{user.xp} XP</span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Задания на день" right="ВСЕ" to="/home/vazifalar">
        <div className="flex flex-col gap-[16px]">
          {tasks.map((task) => (
            <div key={task.name} className="flex items-center gap-[12px]">
              <span className="text-[26px]">{task.icon}</span>
              <div className="flex-1">
                <div className="mb-[6px] flex justify-between text-[14px] font-extrabold text-[#3c3c3c]">
                  <span>{task.name}</span>
                  <span className="text-[#afafaf]">{task.now}/{task.all}</span>
                </div>
                <div className="h-[12px] overflow-hidden rounded-full bg-[#e5e5e5]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${task.color}`}
                    style={{ width: `${Math.min((task.now / task.all) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="rounded-[16px] border-[2px] border-[#e5e5e5] bg-gradient-to-br from-[#235390] to-[#0f2c59] p-[20px] text-white">
        <div className="mb-[8px] flex items-center justify-between">
          <span className="rounded-[6px] bg-gradient-to-r from-[#58cc02] to-[#1cb0f6] px-[8px] py-[2px] text-[11px] font-black tracking-wider uppercase">
            SUPER
          </span>
          <FaWandMagicSparkles className="text-[20px] text-[#ffc800]" />
        </div>
        <h3 className="mb-[6px] text-[18px] font-black">Попробуйте Super</h3>
        <p className="mb-[16px] text-[13px] font-medium text-white/85 leading-relaxed">
          Безлимитные жизни, тренировка ошибок и никакой рекламы.
        </p>
        <button className="w-full cursor-pointer rounded-[12px] border-b-[4px] border-[#d4d4d4] bg-white py-[12px] text-[13px] font-black uppercase tracking-wider text-[#235390] transition-all hover:bg-[#f7f7f7] active:translate-y-[2px] active:border-b-[2px]">
          Попробовать бесплатно
        </button>
      </div>
    </aside>
  );
}

export default RightSide;
