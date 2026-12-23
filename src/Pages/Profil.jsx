import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import avatar from "../assets/sardor.webp";

const user = {
    name: "Сардор Азимов",
    username: "@sardor_learn",
    since: "С октября 2025",
    level: "EN · Уровень A1",
    streak: 14,
    gems: "1 420",
    hearts: 5,
};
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
    const [users, setUsers] = useState([
        { rank: 1, name: "Алина М.", avatar: "АМ", streak: "Серия 21 день", xp: 840, color: "bg-[#2b6c00] text-white" },
        { rank: 2, name: "Тимур К.", avatar: "ТК", streak: "Серия 16 дней", xp: 790, color: "bg-[#00668a] text-white" },
        { rank: 3, name: "Елена В.", avatar: "ЕВ", streak: "Серия 9 дней", xp: 755, color: "bg-[#905a35] text-white" },
        { rank: 4, name: "Сардор Азимов (Вы)", avatar: "СА", streak: "Серия 14 дней", xp: 725, color: "bg-[#d9e9cd] text-[#507924]", current: true },
        { rank: 5, name: "Дильноза Н.", avatar: "ДН", streak: "Серия 7 дней", xp: 615, color: "bg-[#eeeeee] text-[#777777]" },
        { rank: 11, name: "Игорь П.", avatar: "ИП", streak: "Серия 3 дня", xp: 410, color: "bg-[#eeeeee] text-[#777777]" },
    ]);
    const [newFirstName, setNewFirstName] = useState("Сардор");
    const [newLastName, setNewLastName] = useState("Азимов");
    const [isEditing, setIsEditing] = useState(false);

    return (
        <div className="min-h-screen bg-white text-[#1f2a1a]">
            <div className="mx-auto flex max-w-[1280px] flex-col md:flex-row">
                <Sidebar />

                <div className="flex min-w-0 flex-1 flex-col gap-8 px-4 py-6 md:px-6 lg:flex-row">
                    <main className="min-w-0 flex-1">

                        <Outlet />
                        <header className="flex flex-wrap items-center gap-4 border-b border-gray-200 pb-6">
                            <div className="h-[68px] w-[68px] overflow-hidden rounded-full border-[3px] border-[#00668a]">
                                <img src={avatar} alt="Sardor" className="h-full w-full object-cover" />
                            </div>

                            <div className="flex-1">
                                <h1 className="text-xl font-extrabold">
                                    {newFirstName} {newLastName}
                                </h1>
                                <p className="text-xs text-gray-500">{user.username}</p>

                                <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-bold">
                                    <span className="rounded-md bg-[#f3f8ef] px-2 py-0.5">
                                        📅 {user.since}
                                    </span>
                                    <span className="rounded-md bg-[#00668a] px-2 py-0.5 text-white">
                                        {user.level}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsEditing(true)}
                                className="rounded-xl border-2 border-[#00668a] px-4 py-2 text-xs font-bold text-[#00668a] transition hover:bg-[#00668a] hover:text-white"
                            >
                                ✏️ Изменить
                            </button>
                        </header>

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
                                    <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl text-[10px] font-bold"
                                        style={{ background: a.color }}>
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

                    </main>

                    <aside className="w-full shrink-0 lg:w-[300px]">
                        <div className="flex justify-between px-2 text-sm font-extrabold">
                            <span>🔥 {user.streak}</span>
                            <span className="text-[#00668a]">💎 {user.gems}</span>
                            <span className="text-[#c62828]">❤️ {user.hearts}</span>
                        </div>

                        <div className="mt-4 rounded-2xl border border-gray-200 p-4">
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

                            <button className="w-full rounded-xl border-b-4 border-[#1d4a00] bg-[#2b6c00] py-2 text-xs font-bold uppercase text-white">
                                Пригласить
                            </button>
                        </div>
                        <div className="flex flex-col gap-3 mt-5">
                            {users.map((user) => (
                                <div
                                    key={user.rank}
                                    className={`flex items-center justify-between p-4 rounded-xl border ${user.current ? "bg-[#f3f8ef] border-[#b5d69c]" : "border-gray-200"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <h2 className="font-bold w-5">{user.rank}</h2>

                                        <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center font-bold ${user.color}`}>
                                            {user.avatar}
                                        </div>

                                        <div>
                                            <h3 className="font-semibold">{user.name}</h3>
                                            <p className="text-sm text-gray-500">{user.streak}</p>
                                        </div>
                                    </div>

                                    <h3 className="font-bold whitespace-nowrap">{user.xp} XP</h3>
                                </div>
                            ))}
                        </div>
                    </aside>

                </div>
            </div>
            {isEditing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

                    <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">

                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-extrabold text-gray-800">
                                Редактировать профиль
                            </h2>

                            <button
                                onClick={() => setIsEditing(false)}
                                className="rounded-full bg-gray-100 px-3 py-2 text-gray-500 hover:bg-red-100 hover:text-red-500"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="mb-6 flex flex-col items-center">
                            <img
                                src={avatar}
                                alt="Sardor"
                                className="h-20 w-20 rounded-full border-4 border-[#00668a] object-cover"
                            />

                            <p className="mt-2 text-sm font-bold text-gray-500">
                                Измените свои данные
                            </p>
                        </div>

                        <div className="mb-4">
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Имя
                            </label>

                            <input
                                value={newFirstName}
                                onChange={(e) => setNewFirstName(e.target.value)}
                                placeholder="Имя"
                                className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-[#00668a] focus:bg-white"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="mb-2 block text-sm font-bold text-gray-700">
                                Фамилия
                            </label>

                            <input
                                value={newLastName}
                                onChange={(e) => setNewLastName(e.target.value)}
                                placeholder="Фамилия"
                                className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-[#00668a] focus:bg-white"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsEditing(false)}
                                className="flex-1 rounded-xl border-2 border-gray-200 py-3 font-bold text-gray-500 transition hover:bg-gray-100"
                            >
                                Отмена
                            </button>

                            <button
                                onClick={() => {
                                    setUsers(users.map((u) =>
                                        u.current
                                            ? { ...u, name: `${newFirstName} ${newLastName} (Вы)` }
                                            : u
                                    ));
                                    setIsEditing(false);
                                }}
                                className="flex-1 rounded-xl border-b-4 border-[#00445c] bg-[#00668a] py-3 font-bold text-white transition hover:bg-[#005575] active:border-b-0"
                            >
                                Сохранить
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default Profil;