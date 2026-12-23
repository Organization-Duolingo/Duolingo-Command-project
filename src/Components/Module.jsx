import { useNavigate } from "react-router-dom";
import { FaTrophy, FaCheck, FaStar, FaPlay, FaGift, FaLock, FaKiwiBird } from "react-icons/fa6";
import Module from "../Components/Module";

const done = "bg-[#ffc800] border-b-[4px] border-[#d9a600]";
const locked = "bg-[#e8ede0] text-[#5c6356]";

const lessons = [
    { name: "Приветствия", icon: <FaCheck />, style: done, move: "left-[0px]" },
    { name: "Знакомство", icon: <FaStar />, style: done, move: "left-[-35px]" },
    {
        name: "Семья и друзья",
        icon: <FaPlay />,
        style: "bg-[#2b6c00] text-white border-[6px] border-white ring-[3px] ring-[#ddd]",
        move: "left-[-25px]",
        current: true,
    },
    { name: "Сундук XP", icon: <FaGift />, style: "bg-white text-[#d99a00] border-[3px] border-[#eee]", move: "left-[25px]" },
    { name: "Повторение", icon: <FaLock />, style: locked, move: "left-[40px]" },
    { name: "Итог модуля", icon: <FaTrophy />, style: locked, move: "left-[0px]" },
];

function Path() {
    return (
        <div className="flex flex-col items-center gap-[22px] py-[30px]">
            {lessons.map((lesson) => (
                <div key={lesson.name} className={`relative flex flex-col items-center ${lesson.move}`}>
                    {lesson.current && (
                        <span className="mb-[10px] rounded-[6px] border-[1px] border-[#ddd] px-[10px] py-[3px] text-[11px] font-black text-[#2b6c00]">
                            НАЧАТЬ
                        </span>
                    )}

                    <button
                        className={`flex items-center justify-center rounded-full text-[20px] hover:scale-105 ${lesson.current ? "h-[64px] w-[64px]" : "h-[52px] w-[52px]"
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
                                Отличный темп! Ещё 15 XP до цели дня.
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
            <Module
                number={1}
                title="Знакомство и базовые фразы"
                button="СПРАВОЧНИК"
                color="bg-[#2b6c00]"
                onClick={() => navigate("/home/lugat")}
            />
            <Path />
            <hr className="mb-[15px] border-[#e5e5e5]" />
            <Module
                number={2}
                title="Кафе, еда и заказы"
                button="ПЕРЕЙТИ"
                color="bg-[#00668a]"
            />
        </>
    );
}
