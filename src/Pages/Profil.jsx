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

const Profil = () => {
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
                                <h1 className="text-xl font-extrabold">{user.name}</h1>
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

                            <button className="rounded-xl border border-gray-200 px-3 py-2 text-xs font-bold text-[#00668a]">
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

                    </main>

                    <aside className="w-full shrink-0 lg:w-[300px]">
                    </aside>

                </div>
            </div>
        </div>
    );
};

export default Profil;