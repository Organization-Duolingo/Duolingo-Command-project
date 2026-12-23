import { Fragment } from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaMedal, FaGem, FaLock, FaUser, FaArrowUp } from "react-icons/fa";

const users = [
  { rank: 1, name: "Алина М.", avatar: "АМ", streak: "Серия 21 день", xp: 840, color: "bg-[#2b6c00] text-white" },
  { rank: 2, name: "Тимур К.", avatar: "ТК", streak: "Серия 16 дней", xp: 790, color: "bg-[#00668a] text-white" },
  { rank: 3, name: "Елена В.", avatar: "ЕВ", streak: "Серия 9 дней", xp: 755, color: "bg-[#905a35] text-white" },
  { rank: 4, name: "Сардор Азимов (Вы)", streak: "Серия 14 дней", xp: 725, color: "bg-[#d9e9cd] text-[#507924]", current: true },
  { rank: 5, name: "Дильноза Н.", avatar: "ДН", streak: "Серия 7 дней", xp: 615, color: "bg-[#eeeeee] text-[#777777]" },
  { rank: 11, name: "Игорь П.", avatar: "ИП", streak: "Серия 3 дня", xp: 410, color: "bg-[#eeeeee] text-[#777777]" },
];

const leagueStyle =
  "flex h-[44px] w-[44px] items-center justify-center rounded-[14px] bg-[#f5f5f5] text-[20px] text-[#aaaaaa] sm:h-[60px] sm:w-[60px] sm:rounded-[18px] sm:text-[28px]";

function LeagueHeader() {
  return (
    <header className="text-center">
      <div className="mb-[20px] flex items-center justify-center gap-[10px] sm:gap-[18px]">
        <div className={leagueStyle}><FaShieldAlt /></div>
        <div className={leagueStyle}><FaMedal /></div>
        <div className="flex h-[68px] w-[68px] items-center justify-center rounded-[20px] bg-[#ffcc00] text-[32px] text-black shadow-[0_5px_0_#e5b600] sm:h-[88px] sm:w-[88px] sm:rounded-[24px] sm:text-[42px]">
          <FaMedal />
        </div>
        <div className={leagueStyle}><FaGem className="text-[#65c9f7]" /></div>
        <div className={leagueStyle}><FaLock /></div>
      </div>

      <h1 className="text-[26px] font-black sm:text-[28px]">Золотая лига</h1>
      <p className="mt-[6px] text-[14px] font-bold text-[#777777] sm:text-[15px]">
        Топ-10 участников перейдут в Сапфировую лигу · Осталось 3 дня
      </p>
      <hr className="my-[22px] border-[#eeeeee]" />
    </header>
  );
}

function RankingCard({ user }) {
  return (
    <div
      className={`mb-[12px] flex min-h-[84px] w-full items-center justify-between gap-[12px] rounded-[20px] border-[2px] px-[14px] py-[14px] sm:gap-[18px] sm:px-[22px] ${
        user.current
          ? "border-[#658a35] bg-[#eef5e9] text-[#507924]"
          : "border-[#eeeeee] bg-white"
      }`}
    >
      <span className="w-[24px] shrink-0 text-center text-[17px] font-black">
        {user.rank}
      </span>

      <div
        className={`flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full text-[17px] font-black sm:h-[52px] sm:w-[52px] ${user.color}`}
      >
        {user.current ? <FaUser className="text-[22px]" /> : user.avatar}
      </div>

      <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        <h2 className="text-[15px] font-black leading-tight sm:text-[17px]">
          {user.name}
        </h2>
        <p className="mt-[4px] text-[13px] font-bold text-[#777777]">
          {user.streak}
        </p>
      </div>

      <span className="whitespace-nowrap text-[14px] font-black sm:text-[16px]">
        {user.xp} XP
      </span>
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
            <div className="flex items-center justify-center gap-[10px] py-[16px] text-[14px] font-black text-[#507924]">
              <FaArrowUp /> ЗОНА ПОВЫШЕНИЯ <FaArrowUp />
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}

function RatingBanner() {
  return (
    <div className="mt-[20px] rounded-[20px] border-[2px] border-[#eeeeee] bg-[#f7f9f5] p-[20px] sm:p-[26px]">
      <h2 className="text-[20px] font-black leading-tight sm:text-[22px]">
        До 3-го места — 30 XP
      </h2>
      <p className="mt-[8px] text-[14px] font-bold text-[#777777] sm:text-[15px]">
        Пройдите ещё один урок английского, чтобы обойти Елену и попасть в тройку лидеров.
      </p>
      <Link
        to="/home"
        className="mt-[16px] flex h-[50px] w-full cursor-pointer items-center justify-center rounded-[15px] bg-[#2b6c00] text-center text-[15px] font-black text-white transition-all duration-200 hover:bg-[#245900] active:translate-y-[2px]"
      >
        НАЧАТЬ УРОК +15 XP
      </Link>
    </div>
  );
}

export default function Reytinglar() {
  return (
    <div className="w-full text-[#3c3c3c]">
      <LeagueHeader />
      <RankingList />
      <RatingBanner />
    </div>
  );
}
