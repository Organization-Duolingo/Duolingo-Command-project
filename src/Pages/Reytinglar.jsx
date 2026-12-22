import { Fragment } from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaMedal, FaGem, FaLock, FaUser, FaArrowUp, FaFire, FaHeart } from "react-icons/fa";

const users = [
    { rank: 1, name: "Алина М.", avatar: "АМ", streak: "Серия 21 день", xp: 840, color: "bg-[#2b6c00] text-white" },
    { rank: 2, name: "Тимур К.", avatar: "ТК", streak: "Серия 16 дней", xp: 790, color: "bg-[#00668a] text-white" },
    { rank: 3, name: "Елена В.", avatar: "ЕВ", streak: "Серия 9 дней", xp: 755, color: "bg-[#905a35] text-white" },
    { rank: 4, name: "Сардор Азимов (Вы)", streak: "Серия 14 дней", xp: 725, color: "bg-[#d9e9cd] text-[#507924]", current: true },
    { rank: 5, name: "Дильноза Н.", avatar: "ДН", streak: "Серия 7 дней", xp: 615, color: "bg-[#eeeeee] text-[#777777]" },
    { rank: 11, name: "Игорь П.", avatar: "ИП", streak: "Серия 3 дня", xp: 410, color: "bg-[#eeeeee] text-[#777777]" },
];

const leagueStyle = "flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#f5f5f5] text-[20px] text-[#aaaaaa] sm:h-[65px] sm:w-[65px] sm:rounded-[18px] sm:text-[30px]";

function LeagueHeader() {
    return (
        <header className="text-center">
            <div className="mb-[24px] flex items-center justify-center gap-[8px] sm:gap-[20px]">
                <div className={leagueStyle}><FaShieldAlt /></div>
                <div className={leagueStyle}><FaMedal /></div>
                <div className="flex h-[68px] w-[68px] items-center justify-center rounded-[18px] bg-[#ffcc00] text-[32px] text-black shadow-[0_5px_0_#e5b600] sm:h-[100px] sm:w-[100px] sm:rounded-[25px] sm:text-[45px]">
                    <FaMedal />
                </div>
                <div className={leagueStyle}><FaGem className="text-[#65c9f7]" /></div>
                <div className={leagueStyle}><FaLock /></div>
            </div>
            <h1 className="text-[28px] font-black">Золотая лига</h1>
            <p className="mt-[6px] text-[15px] font-bold text-[#777777]">
                Топ-10 участников перейдут в Сапфировую лигу · Осталось 3 дня
            </p>
            <hr className="my-[24px] border-[#eeeeee]" />
        </header>
    );
}

function RankingCard({ user }) {
    return (
        <div className={`mb-[12px] flex min-h-[95px] w-full items-center justify-between gap-[8px] rounded-[20px] border-[2px] px-[10px] py-[18px] sm:gap-[20px] sm:px-[25px] ${
            user.current ? "border-[#658a35] bg-[#eef5e9] text-[#507924]" : "border-[#eeeeee] bg-white"
        }`}>
            <span className="w-[20px] shrink-0 text-center text-[17px] font-black">{user.rank}</span>
            <div className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full text-[18px] font-black sm:h-[55px] sm:w-[55px] ${user.color}`}>
                {user.current ? <FaUser className="text-[24px]" /> : user.avatar}
            </div>
            <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                <h2 className="text-[15px] font-black leading-tight sm:text-[18px]">{user.name}</h2>
                <p className="mt-[4px] text-[13px] font-bold text-[#777777] sm:text-[14px]">{user.streak}</p>
            </div>
            <span className="whitespace-nowrap text-[14px] font-black sm:text-[17px]">{user.xp} XP</span>
        </div>
    );
}

function RankingList() {
    return (
        <div>
            {users.map((user) => (
                <Fragment key={user.rank}>
                    <RankingCard user={user} />
                    {user.rank === 5 && (
                        <div className="flex items-center justify-center gap-[10px] py-[20px] text-[15px] font-black text-[#507924]">
                            <FaArrowUp /> ЗОНА ПОВЫШЕНИЯ <FaArrowUp />
                        </div>
                    )}
                </Fragment>
            ))}
        </div>
    );
}

function RatingInfo() {
    return (
        <aside className="flex min-w-0 flex-col gap-[20px]">
            <div className="flex items-center justify-around py-[12px] text-[16px] font-extrabold">
                <span className="flex items-center gap-[8px] text-[#ffb000]"><FaFire size={22} /> 14</span>
                <span className="flex items-center gap-[8px] text-[#1cb0f6]"><FaGem size={22} /> 1 420</span>
                <span className="flex items-center gap-[8px] text-[#ff4b4b]"><FaHeart size={22} /> 5</span>
            </div>
            <div className="rounded-[20px] border-[2px] border-[#eeeeee] bg-[#f7f9f5] p-[20px] sm:p-[30px]">
                <h2 className="text-[24px] font-black leading-tight">До 3-го места — 30 XP</h2>
                <p className="mt-[12px] text-[16px] font-bold text-[#777777]">
                    Пройдите ещё один урок английского, чтобы обойти Елену и попасть в тройку лидеров.
                </p>
                <Link
                    to="/talim"
                    className="mt-[20px] flex h-[55px] w-full cursor-pointer items-center justify-center rounded-[15px] bg-[#2b6c00] text-center text-[17px] font-black text-white transition-all duration-200 hover:bg-[#245900] active:translate-y-[2px]"
                >
                    НАЧАТЬ УРОК +15 XP
                </Link>
            </div>
        </aside>
    );
}

export default function Reytinglar() {
    return (
        <>
            <main className="min-h-screen bg-white text-[#3c3c3c]">
                <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-[24px] px-[12px] py-[24px] md:px-[32px] lg:grid-cols-[13fr_7fr] lg:gap-[60px] xl:py-[36px]">
                    <div className="min-w-0">
                        <LeagueHeader />
                        <RankingList />
                    </div>
                    <RatingInfo />
                </div>
            </main>
        </>
    );
}
