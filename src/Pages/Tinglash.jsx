import { useEffect, useRef, useState } from "react";
import { FaVolumeUp } from "react-icons/fa";
import { Quiz, secondary } from "./Xatolar";

const phrases = [
    ["I drink water every morning.", "Я пью воду каждое утро.", "Every morning — каждое утро."],
    ["She reads a book.", "Она читает книгу.", "Reads — читает."],
    ["We love coffee.", "Мы любим кофе.", "We — мы."],
    ["I walk to school.", "Я хожу в школу пешком.", "Walk — идти пешком."],
    ["My dog is sleeping.", "Моя собака спит.", "Is sleeping — сейчас спит."],
    ["He plays the piano.", "Он играет на пианино.", "The piano — пианино."],
    ["They live in London.", "Они живут в Лондоне.", "Live — жить."],
    ["Open the window, please.", "Открой окно, пожалуйста.", "Window — окно."],
    ["The train is late.", "Поезд опаздывает.", "Is late — опаздывает."],
    ["It is cold outside.", "На улице холодно.", "Outside — на улице."],
    ["My sister likes apples.", "Моя сестра любит яблоки.", "Apples — яблоки."],
    ["Where is the station?", "Где вокзал?", "Where — где."],
    ["Can you help me?", "Ты можешь мне помочь?", "Help me — помоги мне."],
    ["I need a new bag.", "Мне нужна новая сумка.", "Need — нуждаться."],
    ["We eat dinner together.", "Мы ужинаем вместе.", "Together — вместе."],
    ["The sky is blue.", "Небо голубое.", "Sky — небо."],
    ["She works at home.", "Она работает дома.", "At home — дома."],
    ["I have two brothers.", "У меня два брата.", "Two — два."],
    ["The keys are on the table.", "Ключи на столе.", "On — на поверхности."],
    ["See you tomorrow!", "Увидимся завтра!", "Tomorrow — завтра."],
];

const questions = phrases.map(([text, answer, hint], i) => {
    const options = [1, 2, 3].map(offset => phrases[(i + offset) % phrases.length][1]);
    options.splice((i * 3 + Math.floor(i / 4)) % 4, 0, answer);
    return { id: "audio-" + i, text, answer, options, hint: text + " " + hint };
});

export function AudioButton({ text, large, disabled }) {
    const [error, setError] = useState("");
    const current = useRef(null);
    const supported = window.speechSynthesis && window.SpeechSynthesisUtterance;

    useEffect(() => {
        return () => {
            if (current.current) {
                current.current = null;
                window.speechSynthesis.cancel();
            }
        };
    }, [text]);

    function play(rate) {
        setError("");
        const message = "Не удалось воспроизвести звук. Проверьте английский голос в настройках устройства.";
        try {
            current.current = null;
            window.speechSynthesis.cancel();
            const voice = new SpeechSynthesisUtterance(text);
            voice.lang = "en-US";
            voice.rate = rate;
            current.current = voice;
            voice.onend = () => {
                if (current.current === voice) current.current = null;
            };
            voice.onerror = event => {
                if (current.current === voice && !["canceled", "interrupted"].includes(event.error)) setError(message);
            };
            window.speechSynthesis.speak(voice);
        } catch {
            setError(message);
        }
    }

    if (!supported) return <p className="text-[14px] text-[#777777]">Браузер не поддерживает озвучивание текста.</p>;
    return (
        <div className="flex flex-col items-center gap-[16px]">
            <button aria-label={"Прослушать" + (large ? "" : " " + text)} disabled={disabled} onClick={() => play(1)}
                className={large ? "cursor-pointer rounded-[24px] bg-[#1cb0f6] p-[28px] text-[48px] text-white shadow-[0_4px_0_#168bc2] transition-all duration-200 active:translate-y-[4px] active:shadow-none" : secondary}>
                <FaVolumeUp />
            </button>
            {large && <button className={secondary} onClick={() => play(0.6)}>МЕДЛЕННО</button>}
            {error && <p role="alert" className="text-[#ce3030]">{error}</p>}
        </div>
    );
}

export default function Tinglash({ onFinish }) {
    return <Quiz questions={questions} AudioButton={AudioButton} onFinish={onFinish} />;
}
