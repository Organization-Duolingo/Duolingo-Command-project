import React, { useState } from "react";
import { useUser } from "../Context/UserContext";
import defaultAvatar from "../assets/sardor.webp";

const stats = [
  { icon: "🔥", value: "14 дней", label: "Ударный режим" },
  { icon: "⚡", value: "4 850 XP", label: "Всего опыта" },
  { icon: "🏅", value: "Золотая", label: "Текущая лига" },
  { icon: "🏆", value: "18", label: "Призовых мест" },
];

const week = [
  { day: "Пн", xp: 30, height: 38, color: "#58cc02" },
  { day: "Вт", xp: 45, height: 53, color: "#58cc02" },
  { day: "Ср", xp: 20, height: 28, color: "#e2ead9" },
  { day: "Чт", xp: 60, height: 68, color: "#2b6c00" },
  { day: "Пт", xp: 40, height: 48, color: "#58cc02" },
  { day: "Сб", xp: 35, height: 43, color: "#58cc02" },
  { day: "Вс", xp: 35, height: 43, color: "#00668a" },
];

const achievements = [
  { icon: "🔥", title: "Энтузиаст", percent: "47%", level: 4, current: 14, total: 30, color: "#ff9600", text: "Достигните серии из 30 дней подряд" },
  { icon: "✅", title: "Снайпер", percent: "80%", level: 3, current: 8, total: 10, color: "#58cc02", text: "Завершите 10 уроков без единой ошибки" },
  { icon: "🔤", title: "Словарный запас", percent: "60%", level: 2, current: 120, total: 200, color: "#ffc800", text: "Изучите 200 новых английских слов" },
];

const friends = [
  { name: "Алина М.", avatar: "АМ", xp: 840, status: "В сети", color: "bg-[#2b6c00]", online: true },
  { name: "Тимур К.", avatar: "ТК", xp: 790, status: "2 ч назад", color: "bg-[#00668a]" },
  { name: "Дильноза Н.", avatar: "ДН", xp: 615, status: "Вчера", color: "bg-[#905a10]" },
];

const Profil = () => {
  const { user: currentUser, loginUser } = useUser();

  const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
  const activeUser =
    currentUser ||
    JSON.parse(localStorage.getItem("currentUser")) ||
    savedUsers[savedUsers.length - 1] ||
    {};

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editFirstName, setEditFirstName] = useState(activeUser.firstName || "");
  const [editLastName, setEditLastName] = useState(activeUser.lastName || "");
  const [editUsername, setEditUsername] = useState(activeUser.username || "");

  const fullName =
    `${activeUser.firstName || ""} ${activeUser.lastName || ""}`.trim() ||
    "Сардор Азимов";

  const userNameText = activeUser.username
    ? activeUser.username.startsWith("@")
      ? activeUser.username
      : `@${activeUser.username}`
    : "@sardor_learn";

  const initials =
    `${activeUser.firstName?.[0] || "С"}${activeUser.lastName?.[0] || "А"}`.toUpperCase();

  const users = [
    { rank: 1, name: "Алина М.", avatar: "АМ", streak: "Серия 21 день", xp: 840, color: "bg-[#2b6c00] text-white" },
    { rank: 2, name: "Тимур К.", avatar: "ТК", streak: "Серия 16 дней", xp: 790, color: "bg-[#00668a] text-white" },
    { rank: 3, name: "Елена В.", avatar: "ЕВ", streak: "Серия 9 дней", xp: 755, color: "bg-[#905a35] text-white" },
    { rank: 4, name: `${fullName} (Вы)`, avatar: initials, streak: "Серия 14 дней", xp: 725, color: "bg-[#d9e9cd] text-[#507924]", current: true },
    { rank: 5, name: "Дильноза Н.", avatar: "ДН", streak: "Серия 7 дней", xp: 615, color: "bg-[#eeeeee] text-[#777777]" },
    { rank: 11, name: "Игорь П.", avatar: "ИП", streak: "Серия 3 дня", xp: 410, color: "bg-[#eeeeee] text-[#777777]" },
  ];
  const handleOpenEdit = () => {
    setEditFirstName(activeUser.firstName || "");
    setEditLastName(activeUser.lastName || "");
    setEditUsername(activeUser.username || "");
    setIsEditOpen(true);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const cleanUsername = editUsername.replace(/^@/, "").trim();
    const updatedUser = {
      ...activeUser,
      firstName: editFirstName.trim(),
      lastName: editLastName.trim(),
      username: cleanUsername,
    };

    const updatedUsersList = savedUsers.map((u) =>
      u.email === activeUser.email && activeUser.email ? updatedUser : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsersList));
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    if (loginUser) loginUser(updatedUser);
    setIsEditOpen(false);
  };

  const handleInvite = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("URL copy qilindi!");
  };

  return (
    <div className="w-full text-[#1f2a1a]">
      <header className="flex flex-wrap items-center gap-4 border-b border-gray-200 pb-6">
        <div className="h-[68px] w-[68px] overflow-hidden rounded-full border-[3px] border-[#00668a]">
          <img
            src={activeUser.image || defaultAvatar}
            alt={fullName}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex-1">
          <h1 className="text-xl font-extrabold">{fullName}</h1>
          <p className="text-xs text-gray-500">{userNameText}</p>

          <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-bold">
            <span className="rounded-md bg-[#f3f8ef] px-2 py-0.5">
              📅 С октября 2025
            </span>
            <span className="rounded-md bg-[#00668a] px-2 py-0.5 text-white">
              EN · Уровень A1
            </span>
          </div>
        </div>

        <button
          onClick={handleOpenEdit}
          className="cursor-pointer rounded-xl border border-gray-200 px-3 py-2 text-xs font-bold text-[#00668a] hover:bg-gray-50"
        >
          ✏️ Изменить
        </button>
      </header>

      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[380px] rounded-2xl border-2 border-[#e5e5e5] bg-white p-6">
            <h2 className="mb-4 text-lg font-black text-[#3c3c3c]">
              Редактировать профиль
            </h2>

            <form onSubmit={handleSaveEdit} className="flex flex-col gap-3">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-gray-500">
                  Имя
                </label>
                <input
                  required
                  value={editFirstName}
                  onChange={(e) => setEditFirstName(e.target.value)}
                  className="input input-bordered w-full rounded-xl border-2 bg-[#f7f7f7] font-bold"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-gray-500">
                  Фамилия
                </label>
                <input
                  value={editLastName}
                  onChange={(e) => setEditLastName(e.target.value)}
                  className="input input-bordered w-full rounded-xl border-2 bg-[#f7f7f7] font-bold"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-gray-500">
                  Username
                </label>
                <input
                  required
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  className="input input-bordered w-full rounded-xl border-2 bg-[#f7f7f7] font-bold"
                />
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="w-1/2 cursor-pointer rounded-xl border-2 border-[#e5e5e5] py-2.5 text-xs font-extrabold uppercase text-gray-500 hover:bg-gray-50"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="w-1/2 cursor-pointer rounded-xl border-b-4 border-[#46a302] bg-[#58cc02] py-2.5 text-xs font-extrabold uppercase text-white hover:brightness-105 active:translate-y-[2px]"
                >
                  Сохранить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <h2 className="mb-3 mt-6 font-extrabold">Статистика</h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {stats.map((item) => (
          <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-gray-200 p-4">
            <span className="text-2xl">{item.icon}</span>
            <div>
              <p className="font-extrabold">{item.value}</p>
              <p className="text-xs text-gray-500">{item.label}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-6 rounded-2xl border border-gray-200 p-4">
        <div className="flex justify-between">
          <div>
            <h2 className="font-extrabold">Опыт за неделю</h2>
            <p className="text-xs text-gray-500">Среднее: 38 XP в день</p>
          </div>
          <p className="font-extrabold text-[#2b6c00]">265 XP</p>
        </div>

        <div className="mt-6 flex h-[110px] items-end justify-around">
          {week.map((d) => (
            <div key={d.day} className="flex flex-col items-center gap-1 text-[11px] font-bold">
              <span>{d.xp}</span>
              <div className="w-6 rounded-t-lg" style={{ height: d.height, background: d.color }} />
              <span>{d.day}</span>
            </div>
          ))}
        </div>
      </section>

      <h2 className="mb-3 mt-6 font-extrabold">Достижения</h2>

      <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200">
        {achievements.map((a) => (
          <div key={a.title} className="flex items-center gap-3 p-3">
            <div
              className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl text-[10px] font-bold"
              style={{ background: a.color }}
            >
              {a.icon}
              Ур. {a.level}
            </div>

            <div className="flex-1">
              <div className="flex justify-between text-xs font-bold">
                <h3>{a.title}</h3>
                <span>{a.current}/{a.total}</span>
              </div>

              <div className="my-1 h-2 overflow-hidden rounded-full bg-[#e2ead9]">
                <div className="h-full rounded-full" style={{ width: a.percent, background: a.color }} />
              </div>

              <p className="text-xs text-gray-500">{a.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-gray-200 p-4">
        <div className="flex justify-around border-b border-gray-200 text-[11px] font-bold uppercase">
          <span className="border-b-2 border-[#00668a] pb-2 text-[#00668a]">Подписки (4)</span>
          <span className="pb-2 text-gray-500">Друзья (6)</span>
        </div>

        {friends.map((f) => (
          <div key={f.name} className="mt-3 flex items-center gap-2">
            <div className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white ${f.color}`}>
              {f.avatar}
            </div>

            <div className="flex-1 text-xs">
              <p className="font-bold">{f.name}</p>
              <p className="text-[10px] text-gray-500">{f.xp} XP</p>
            </div>

            <span className={`text-[10px] font-bold ${f.online ? "text-[#2b6c00]" : "text-gray-500"}`}>
              {f.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-gray-200 bg-[#f6f9f3] p-4">
        <h2 className="flex items-center justify-between text-sm font-extrabold">
          Пригласите друзей <span>👥</span>
        </h2>

        <p className="my-2 text-xs text-gray-600">
          Учите английский вместе и получайте +500 алмазов за каждого друга.
        </p>

        <button
          onClick={handleInvite}
          className="w-full cursor-pointer rounded-xl border-b-4 border-[#1d4a00] bg-[#2b6c00] py-2.5 text-xs font-bold uppercase text-white transition-all hover:bg-[#245900] active:translate-y-[2px]"
        >
          Пригласить
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        {users.map((item) => (
          <div
            key={item.rank}
            className={`flex items-center justify-between rounded-xl border p-4 ${item.current ? "border-[#b5d69c] bg-[#f3f8ef]" : "border-gray-200"
              }`}
          >
            <div className="flex items-center gap-3">
              <h2 className="w-5 font-bold">{item.rank}</h2>

              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-bold ${item.color}`}>
                {item.avatar}
              </div>

              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.streak}</p>
              </div>
            </div>

            <h3 className="whitespace-nowrap font-bold">{item.xp} XP</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profil;
