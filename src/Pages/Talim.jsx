import { useNavigate } from "react-router-dom";
import {
    FaTrophy,
    FaCheck,
    FaStar,
    FaPlay,
    FaGift,
    FaLock,
    FaKiwiBird,
} from "react-icons/fa6";
import Module from "../Components/Module";

const done = "bg-[#ffc800] border-b-[4px] border-[#d9a600]";
const locked = "bg-[#e8ede0] text-[#5c6356]";

const modules = [
    {
        section: 1,
        number: 1,
        title: "Знакомство и базовые фразы",
        button: "СПРАВОЧНИК",
        color: "bg-[#2b6c00]",
        to: "/home/lugat",
        lessons: [
            { id: 1, name: "Приветствия", icon: <FaCheck />, style: done, move: "left-[0px]" },
            { id: 2, name: "Знакомство", icon: <FaStar />, style: done, move: "left-[-35px]" },
            {
                id: 3,
                name: "Семья и друзья",
                icon: <FaPlay />,
                style: "bg-[#2b6c00] text-white border-[6px] border-white ring-[3px] ring-[#ddd]",
                move: "left-[-25px]",
                current: true,
                tip: "Отличный темп! Ещё 15 XP до цели дня.",
            },
            { id: 4, name: "Сундук XP", icon: <FaGift />, style: "bg-white text-[#d99a00] border-[3px] border-[#eee]", move: "left-[25px]" },
            { id: 5, name: "Повторение", icon: <FaLock />, style: locked, move: "left-[40px]", isLocked: true },
            { id: 6, name: "Итог модуля", icon: <FaTrophy />, style: locked, move: "left-[0px]", isLocked: true },
        ],
    },
    {
        section: 1,
        number: 2,
        title: "Кафе, еда и заказы",
        button: "ПЕРЕЙТИ",
        color: "bg-[#00668a]",
        to: "/home/lugat",
        lessons: [
            { id: 7, name: "Завтрак", icon: <FaLock />, style: locked, move: "left-[0px]", isLocked: true },
            { id: 8, name: "В ресторане", icon: <FaLock />, style: locked, move: "left-[-35px]", isLocked: true },
            { id: 9, name: "Напитки", icon: <FaLock />, style: locked, move: "left-[-25px]", isLocked: true },
            { id: 10, name: "Сундук XP", icon: <FaGift />, style: "bg-white text-[#d99a00] border-[3px] border-[#eee]", move: "left-[25px]" },
            { id: 11, name: "Счёт и оплата", icon: <FaLock />, style: locked, move: "left-[40px]", isLocked: true },
            { id: 12, name: "Итог модуля", icon: <FaTrophy />, style: locked, move: "left-[0px]", isLocked: true },
        ],
    },
    {
        section: 1,
        number: 3,
        title: "Город и транспорт",
        button: "СПРАВОЧНИК",
        color: "bg-[#58a700]",
        to: "/home/lugat",
        lessons: [
            { id: 13, name: "Как пройти?", icon: <FaLock />, style: locked, move: "left-[0px]", isLocked: true },
            { id: 14, name: "Метро и автобус", icon: <FaLock />, style: locked, move: "left-[-35px]", isLocked: true },
            { id: 15, name: "Такси и вокзал", icon: <FaLock />, style: locked, move: "left-[-25px]", isLocked: true },
            { id: 16, name: "Сундук XP", icon: <FaGift />, style: "bg-white text-[#d99a00] border-[3px] border-[#eee]", move: "left-[25px]" },
            { id: 17, name: "Повторение", icon: <FaLock />, style: locked, move: "left-[40px]", isLocked: true },
            { id: 18, name: "Итог модуля", icon: <FaTrophy />, style: locked, move: "left-[0px]", isLocked: true },
        ],
    },

];

function Path({ lessons, moduleTitle }) {
    const navigate = useNavigate();

    const handleLessonClick = (lesson) => {
        navigate("/home/vazifalar", {
            state: {
                lessonId: lesson.id,
                lessonName: lesson.name,
                moduleTitle: moduleTitle,
            },
        });
    };

    return (
        <div className="flex flex-col items-center gap-[22px] py-[30px]">
            {lessons.map((lesson) => (
                <div key={lesson.id} className={`relative flex flex-col items-center ${lesson.move}`}>
                    {lesson.current && (
                        <span className="mb-[10px] rounded-[6px] border-[1px] border-[#ddd] px-[10px] py-[3px] text-[11px] font-black text-[#2b6c00]">
                            НАЧАТЬ
                        </span>
                    )}

                    <button
                        onClick={() => handleLessonClick(lesson)}
                        className={`flex cursor-pointer items-center justify-center rounded-full text-[20px] transition hover:scale-105 ${lesson.current ? "h-[64px] w-[64px]" : "h-[52px] w-[52px]"
                            } ${lesson.style}`}
                    >
                        {lesson.icon}
                    </button>
                    <p className="mt-[6px] whitespace-nowrap text-[11px] font-extrabold">{lesson.name}</p>

                    {lesson.current && (
                        <div className="mt-[8px] flex items-center gap-[5px] md:absolute md:left-[110px] md:top-[25px] md:mt-[0px]">
                            <div className="rounded-[12px] border-[1px] border-[#eee] p-[10px] text-[28px] text-[#58cc02]">
                                <FaKiwiBird />
                            </div>
                            <p className="w-[80px] rounded-[8px] border-[1px] border-[#ddd] bg-[#f3f5f1] p-[6px] text-[11px]">
                                {lesson.tip}
                            </p>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default function Talim() {
    const navigate = useNavigate();

    return (
        <>
            {modules.map((mod, idx) => (
                <div key={`${mod.section}-${mod.number}`}>
                    <Module
                        section={mod.section}
                        number={mod.number}
                        title={mod.title}
                        button={mod.button}
                        color={mod.color}
                        onClick={() => navigate(mod.to)}
                    />
                    <Path lessons={mod.lessons} moduleTitle={mod.title} />
                    {idx !== modules.length - 1 && <hr className="mb-[15px] border-[#e5e5e5]" />}
                </div>
            ))}
        </>
    );
}
