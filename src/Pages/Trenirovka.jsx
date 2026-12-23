import { useSearchParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaKiwiBird,
  FaExclamationCircle,
  FaAssistiveListeningSystems,
  FaMicrophone,
  FaBookOpen,
} from "react-icons/fa";
import Xatolar, { MistakeCount } from "./Xatolar";
import Tinglash from "./Tinglash";
import Gapirish from "./Gapirish";
import Lugat from "./Lugat";

const skills = [
  {
    page: "xatolar",
    icon: <FaExclamationCircle className="text-[#ff4b4b]" />,
    title: "Работа над ошибками",
    description: "Повторите фразы, в которых были неточности.",
  },
  {
    page: "tinglash",
    icon: <FaAssistiveListeningSystems className="text-[#1cb0f6]" />,
    label: "АУДИО",
    title: "Аудирование",
    description: "Тренируйте понимание английской речи на слух.",
  },
  {
    page: "gapirish",
    icon: <FaMicrophone className="text-[#58cc02]" />,
    label: "РЕЧЬ",
    title: "Разговорная практика",
    description: "Произносите диалоги и проверяйте акцент.",
  },
  {
    page: "lugat",
    icon: <FaBookOpen className="text-[#ffc800]" />,
    label: "120 слов",
    title: "Словарь",
    description: "Быстрые карточки для повторения лексики.",
  },
];

function DailyReview({ onStart }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-[16px] rounded-[20px] bg-[#2b6c00] p-[20px] text-white sm:p-[24px]">
      <div className="flex min-w-0 items-center gap-[16px]">
        <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[16px] bg-white text-[34px] text-[#58cc02] sm:h-[68px] sm:w-[68px] sm:text-[42px]">
          <FaKiwiBird />
        </div>
        <div className="min-w-0">
          <p className="text-[12px] font-extrabold tracking-wide text-[#c8efa6] uppercase">
            ОБЗОР ДНЯ
          </p>
          <h2 className="mt-[4px] text-[20px] font-extrabold leading-tight sm:text-[22px]">
            Закрепите 15 слов
          </h2>
        </div>
      </div>

      <button
        onClick={onStart}
        className="w-full shrink-0 cursor-pointer rounded-[15px] bg-white px-[20px] py-[13px] text-[14px] font-black text-[#2b6c00] shadow-[0_4px_0_#d5d5d5] transition-all duration-200 hover:bg-[#f5ffec] active:translate-y-[3px] active:shadow-none sm:w-auto"
      >
        НАЧАТЬ +20 XP
      </button>
    </div>
  );
}

function PersonalSkills({ onOpen }) {
  return (
    <section>
      <h2 className="mb-[18px] text-[22px] font-extrabold sm:text-[24px]">
        Персональные навыки
      </h2>
      <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
        {skills.map((skill) => (
          <div
            key={skill.title}
            role="button"
            tabIndex={0}
            onClick={() => onOpen(skill.page)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpen(skill.page);
              }
            }}
            className="cursor-pointer rounded-[20px] border-[2px] border-[#e5e5e5] bg-white p-[22px] shadow-[0_3px_0_#e5e5e5] transition-all duration-200 hover:-translate-y-[2px] hover:bg-[#f7f7f7] hover:shadow-[0_5px_0_#e5e5e5]"
          >
            <div className="mb-[16px] flex items-start justify-between text-[38px]">
              {skill.icon}
              <span className="text-[13px] font-extrabold text-[#888888]">
                {skill.label || <MistakeCount />}
              </span>
            </div>
            <h3 className="text-[19px] font-extrabold leading-tight">
              {skill.title}
            </h3>
            <p className="mt-[8px] text-[14px] leading-[21px] text-[#777777]">
              {skill.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Topic({ title, percent, color }) {
  return (
    <div className="flex items-center justify-between gap-[8px] rounded-[12px] bg-[#f7f7f7] px-[16px] py-[14px] font-bold">
      <span>{title}</span>
      <span className={color}>{percent}%</span>
    </div>
  );
}

function WeakTopics() {
  return (
    <section className="flex flex-col gap-[12px] rounded-[20px] border-[2px] border-[#e5e5e5] bg-white p-[20px]">
      <div className="mb-[4px] flex flex-wrap items-center justify-between gap-[8px] font-extrabold">
        <h2 className="text-[19px]">Слабые темы</h2>
        <span className="text-[13px] tracking-wide text-[#1cb0f6]">3 ТЕМЫ</span>
      </div>
      <Topic title="Артикли a / the" percent={55} color="text-[#ff4b4b]" />
      <Topic title="Глагол to be" percent={68} color="text-[#ff9600]" />
    </section>
  );
}

const pages = {
  xatolar: Xatolar,
  tinglash: Tinglash,
  gapirish: Gapirish,
  lugat: Lugat,
};

export default function Trenirovka() {
  const [params, setParams] = useSearchParams();
  const skill = skills.find((item) => item.page === params.get("mashq"));

  function openPage(page) {
    const next = new URLSearchParams(params);
    if (page) next.set("mashq", page);
    else next.delete("mashq");
    setParams(next, { replace: !page });
    window.scrollTo(0, 0);
  }

  if (skill) {
    const Page = pages[skill.page];
    return (
      <div className="mx-auto w-full max-w-[760px] text-[#3c3c3c] [overflow-wrap:anywhere]">
        <button
          onClick={() => openPage()}
          className="flex cursor-pointer items-center gap-[10px] font-black text-[#777777] hover:text-[#1cb0f6]"
        >
          <FaArrowLeft /> НАЗАД
        </button>
        <h1 className="my-[20px] flex items-center gap-[12px] text-[24px] font-black">
          <span className="shrink-0">{skill.icon}</span>
          {skill.title}
        </h1>
        <Page onFinish={() => openPage()} />
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-[28px] text-[#3c3c3c]">
      <h1 className="sr-only">Тренировка</h1>
      <DailyReview onStart={() => openPage("lugat")} />
      <PersonalSkills onOpen={openPage} />
      <WeakTopics />
    </div>
  );
}
