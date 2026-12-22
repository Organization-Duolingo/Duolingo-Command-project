import { useSearchParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Xatolar, { MistakeCount } from "./Xatolar";
import Tinglash from "./Tinglash";
import Gapirish from "./Gapirish";
import Lugat from "./Lugat";
import { FaKiwiBird, FaExclamationCircle, FaAssistiveListeningSystems, FaMicrophone, FaBookOpen, FaFire, FaGem, FaHeart } from "react-icons/fa";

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

function DailyReview() {
    return (
        <div className="flex flex-col gap-[20px] rounded-[20px] bg-[#2b6c00] p-[20px] text-white sm:flex-row sm:items-center sm:justify-between md:p-[28px]">
            <div className="flex items-center gap-[16px]">
                <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[16px] bg-white text-[38px] text-[#58cc02] sm:h-[76px] sm:w-[76px] sm:text-[48px]">
                    <FaKiwiBird />
                </div>
                <div>
                    <p className="text-[13px] font-extrabold tracking-wide text-[#c8efa6]">ОБЗОР ДНЯ</p>
                    <h2 className="mt-[4px] text-[20px] font-extrabold leading-tight sm:text-[24px]">Закрепите 15 слов</h2>
                </div>
            </div>
            <button className="shrink-0 cursor-pointer rounded-[15px] bg-white px-[22px] py-[14px] text-[15px] font-black text-[#2b6c00] shadow-[0_4px_0_#d5d5d5] transition-all duration-200 hover:bg-[#f5ffec] active:translate-y-[4px] active:shadow-none">
                НАЧАТЬ +20 XP
            </button>
        </div>
    );
}

function PersonalSkills({ onOpen }) {
    return (
        <section>
            <h2 className="mb-[20px] text-[22px] font-extrabold sm:text-[26px]">Персональные навыки</h2>
            <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2">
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
                        className="cursor-pointer rounded-[20px] border-[2px] border-[#e5e5e5] bg-white p-[28px] shadow-[0_3px_0_#e5e5e5] transition-all duration-200 hover:-translate-y-[2px] hover:bg-[#f7f7f7] hover:shadow-[0_5px_0_#e5e5e5]"
                    >
                        <div className="mb-[20px] flex items-start justify-between text-[42px]">
                            {skill.icon}
                            <span className="text-[14px] font-extrabold text-[#888888]">{skill.label || <MistakeCount />}</span>
                        </div>
                        <h3 className="text-[20px] font-extrabold leading-tight">{skill.title}</h3>
                        <p className="mt-[8px] text-[16px] leading-[23px] text-[#777777]">{skill.description}</p>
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
        <section className="flex flex-col gap-[12px] rounded-[20px] border-[2px] border-[#e5e5e5] bg-white p-[20px] xl:p-[24px]">
            <div className="mb-[6px] flex flex-wrap items-center justify-between gap-[8px] font-extrabold">
                <h2 className="text-[20px]">Слабые темы</h2>
                <span className="text-[13px] tracking-wide text-[#1cb0f6]">3 ТЕМЫ</span>
            </div>
            <Topic title="Артикли a / the" percent={55} color="text-[#ff4b4b]" />
            <Topic title="Глагол to be" percent={68} color="text-[#ff9600]" />
        </section>
    );
}

const pages = { xatolar: Xatolar, tinglash: Tinglash, gapirish: Gapirish, lugat: Lugat };

export default function Trenirovka() {
    const [params, setParams] = useSearchParams();
    const skill = skills.find(item => item.page === params.get("mashq"));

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
            <main className="mx-auto min-h-screen max-w-[800px] bg-white px-[14px] py-[24px] text-[#3c3c3c] [overflow-wrap:anywhere] sm:px-[24px] md:py-[32px] lg:px-[36px] xl:py-[48px]">
                <button onClick={() => openPage()} className="flex cursor-pointer items-center gap-[10px] font-black text-[#777777] hover:text-[#1cb0f6]">
                    <FaArrowLeft /> НАЗАД
                </button>
                <h1 className="my-[20px] flex items-center gap-[12px] text-[24px] font-black">
                    <span className="shrink-0">{skill.icon}</span>{skill.title}
                </h1>
                <Page onFinish={() => openPage()} />
            </main>
        );
    }

    return (
        <>
            <main className="min-h-screen bg-white text-[#3c3c3c]">
                <h1 className="sr-only">Тренировка</h1>
                <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-[28px] px-[16px] py-[24px] md:px-[32px] lg:grid-cols-[13fr_7fr] xl:gap-[40px] xl:py-[36px]">
                    <div className="flex min-w-0 flex-col gap-[30px]">
                        <DailyReview />
                        <PersonalSkills onOpen={openPage} />
                    </div>
                    <aside className="flex min-w-0 flex-col gap-[20px]">
                        <div className="flex items-center justify-around py-[12px] text-[16px] font-extrabold">
                            <span className="flex items-center gap-[8px] text-[#ff9600]"><FaFire size={22} /> 14</span>
                            <span className="flex items-center gap-[8px] text-[#1cb0f6]"><FaGem size={22} /> 1 420</span>
                            <span className="flex items-center gap-[8px] text-[#ff4b4b]"><FaHeart size={22} /> 5</span>
                        </div>
                        <WeakTopics />
                    </aside>
                </div>
            </main>
        </>
    );
    
}
