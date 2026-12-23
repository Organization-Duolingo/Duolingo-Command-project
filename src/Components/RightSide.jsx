import { useState, useEffect } from "react";
import {
  FaBullseye,
  FaFire,
  FaGem,
  FaHeart,
  FaBolt,
  FaWandMagicSparkles,
  FaMedal,
  FaInfinity,
  FaCheck,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

function Card({ title, right, to, children }) {
  return (
    <div className="rounded-2xl border-2 border-[#e5e5e5] bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-extrabold text-[#3c3c3c]">{title}</h3>
        {to ? (
          <Link to={to} className="text-xs font-extrabold uppercase text-[#1cb0f6] hover:text-[#1899d6]">
            {right}
          </Link>
        ) : (
          <span className="text-xs font-extrabold text-[#1cb0f6]">{right}</span>
        )}
      </div>
      {children}
    </div>
  );
}

function RightSide() {
  const [isSuper, setIsSuper] = useState(() => localStorage.getItem("isSuper") === "true");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userXp, setUserXp] = useState(() => Number(localStorage.getItem("userXp") || 725));
  const [dailyXp, setDailyXp] = useState(() => Number(localStorage.getItem("dailyXp") || 35));

  useEffect(() => {
    const syncXp = () => {
      setUserXp(Number(localStorage.getItem("userXp") || 725));
      setDailyXp(Number(localStorage.getItem("dailyXp") || 35));
    };

    window.addEventListener("xpUpdated", syncXp);
    window.addEventListener("storage", syncXp);
    return () => {
      window.removeEventListener("xpUpdated", syncXp);
      window.removeEventListener("storage", syncXp);
    };
  }, []);

  const users = [
    { place: 1, name: "Алина М.", xp: 840 },
    { place: 2, name: "Тимур К.", xp: 790 },
    { place: 4, name: "Вы", xp: userXp, me: true },
  ].sort((a, b) => b.xp - a.xp).map((u, idx) => ({ ...u, place: idx + 1 }));

  const tasks = [
    { name: "Заработать 50 XP", now: dailyXp, all: 50, icon: <FaBolt className="text-[#ffc800]" />, color: "bg-[#58cc02]" },
    { name: "2 урока без ошибок", now: 1, all: 2, icon: <FaBullseye className="text-[#ff4b4b]" />, color: "bg-[#ffc800]" },
  ];

  const myPlace = users.find((u) => u.me)?.place || 4;

  const handleActivateSuper = () => {
    setIsSuper(true);
    localStorage.setItem("isSuper", "true");
    setIsModalOpen(false);
  };

  return (
    <aside className="sticky top-0 flex h-fit w-full flex-col gap-5 px-4 py-6 md:w-80">
      <div className="flex items-center justify-around rounded-xl p-2 text-sm font-extrabold">
        <span className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-[#ff9600] hover:bg-[#f7f7f7]">
          <FaFire className="text-xl" /> 14
        </span>
        <span className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-[#1cb0f6] hover:bg-[#f7f7f7]">
          <FaGem className="text-xl" /> 1 420
        </span>
        <span className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-[#ff4b4b] hover:bg-[#f7f7f7]">
          <FaHeart className="text-xl" /> {isSuper ? <FaInfinity className="text-lg" /> : 5}
        </span>
      </div>

      <Card title="Золотая лига" right="РЕЙТИНГ" to="/home/reytinglar">
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-[#fff8e6] p-3 text-xs font-semibold text-[#4b4b4b]">
          <FaMedal className="shrink-0 text-3xl text-[#ffc800]" />
          <p>Вы на {myPlace}-м месте! Продолжайте, чтобы перейти в Сапфировую лигу.</p>
        </div>
        <div className="flex flex-col gap-1.5 text-sm">
          {users.map((user) => (
            <div
              key={user.name}
              className={`flex items-center justify-between rounded-lg px-2.5 py-2 ${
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
        <div className="flex flex-col gap-4">
          {tasks.map((task) => (
            <div key={task.name} className="flex items-center gap-3">
              <span className="text-2xl">{task.icon}</span>
              <div className="flex-1">
                <div className="mb-1.5 flex justify-between text-sm font-extrabold text-[#3c3c3c]">
                  <span>{task.name}</span>
                  <span className="text-[#afafaf]">{task.now}/{task.all}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-[#e5e5e5]">
                  <div
                    className={`h-full rounded-full transition-all ${task.color}`}
                    style={{ width: `${Math.min((task.now / task.all) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="rounded-2xl border-2 border-[#e5e5e5] bg-gradient-to-br from-[#235390] to-[#0f2c59] p-5 text-white">
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded bg-gradient-to-r from-[#58cc02] to-[#1cb0f6] px-2 py-0.5 text-xs font-black uppercase">
            SUPER
          </span>
          <FaWandMagicSparkles className="text-xl text-[#ffc800]" />
        </div>
        <h3 className="mb-1.5 text-lg font-black">
          {isSuper ? "Super активен!" : "Попробуйте Super"}
        </h3>
        <p className="mb-4 text-xs text-white/85">
          {isSuper
            ? "У вас безлимитные жизни, нет рекламы и открыта тренировка ошибок."
            : "Безлимитные жизни, тренировка ошибок и никакой рекламы."}
        </p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full cursor-pointer rounded-xl border-b-4 border-[#d4d4d4] bg-white py-3 text-xs font-black uppercase text-[#235390] transition hover:bg-[#f7f7f7] active:translate-y-0.5"
        >
          {isSuper ? "Управление подпиской" : "Попробовать бесплатно"}
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-[400px] rounded-2xl border-2 border-[#235390] bg-gradient-to-br from-[#235390] to-[#0f2c59] p-6 text-white">
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded bg-gradient-to-r from-[#58cc02] to-[#1cb0f6] px-2.5 py-0.5 text-xs font-black uppercase">
                SUPER DUOLINGUA
              </span>
              <FaWandMagicSparkles className="text-2xl text-[#ffc800]" />
            </div>

            <h2 className="mb-2 text-xl font-black">
              {isSuper ? "Вы уже на Super!" : "14 дней бесплатно"}
            </h2>
            <p className="mb-4 text-xs text-white/80">
              Учите язык быстрее без ограничений:
            </p>

            <div className="mb-5 flex flex-col gap-2.5 text-xs font-bold">
              <div className="flex items-center gap-2.5 rounded-xl bg-white/10 p-3">
                <FaInfinity className="text-lg text-[#ff4b4b]" />
                <span>Безлимитные жизни в каждом уроке</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-white/10 p-3">
                <FaCheck className="text-lg text-[#58cc02]" />
                <span>Персональная работа над ошибками</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-white/10 p-3">
                <FaBolt className="text-lg text-[#ffc800]" />
                <span>Никакой рекламы во время обучения</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {!isSuper ? (
                <button
                  onClick={handleActivateSuper}
                  className="w-full cursor-pointer rounded-xl border-b-4 border-[#46a302] bg-[#58cc02] py-3 text-xs font-black uppercase text-white transition hover:brightness-105 active:translate-y-0.5"
                >
                  Активировать 14 дней бесплатно
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsSuper(false);
                    localStorage.removeItem("isSuper");
                    setIsModalOpen(false);
                  }}
                  className="w-full cursor-pointer rounded-xl border-b-4 border-[#cc3c3c] bg-[#ff4b4b] py-3 text-xs font-black uppercase text-white transition hover:brightness-105 active:translate-y-0.5"
                >
                  Отключить Super
                </button>
              )}

              <button
                onClick={() => setIsModalOpen(false)}
                className="w-full cursor-pointer rounded-xl py-2.5 text-xs font-extrabold uppercase text-white/75 hover:text-white"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

export default RightSide;
