import { useEffect, useRef, useState } from "react";
import { FaMicrophone, FaStop } from "react-icons/fa";
import { button, panel, Progress, secondary } from "./Xatolar";
import { AudioButton } from "./Tinglash";

const phrases = [
    ["How are you today?", "Как у тебя сегодня дела?"],
    ["Nice to meet you.", "Приятно познакомиться."],
    ["What is your name?", "Как тебя зовут?"],
    ["I am learning English.", "Я учу английский."],
    ["Where do you live?", "Где ты живёшь?"],
    ["I like this song.", "Мне нравится эта песня."],
    ["Could you speak slowly?", "Вы могли бы говорить медленно?"],
    ["Thank you very much.", "Большое спасибо."],
    ["Have a good day!", "Хорошего дня!"],
    ["What time is it?", "Который час?"],
    ["I love my family.", "Я люблю свою семью."],
    ["This is my friend.", "Это мой друг."],
    ["Please close the door.", "Пожалуйста, закрой дверь."],
    ["Are you ready?", "Ты готов?"],
    ["I feel great.", "Я отлично себя чувствую."],
    ["Can I sit here?", "Можно здесь сесть?"],
    ["How much is this?", "Сколько это стоит?"],
    ["I would like some tea.", "Мне бы хотелось чаю."],
    ["The weather is beautiful.", "Погода прекрасная."],
    ["See you next week.", "Увидимся на следующей неделе."],
];

function words(text) {
    return text.toLowerCase().replace(/['’]/g, "").match(/[a-z0-9]+/g) || [];
}

function matchPercent(expected, spoken) {
    const a = words(expected);
    const b = words(spoken);
    const rows = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    a.forEach((word, i) => {
        b.forEach((other, j) => {
            rows[i + 1][j + 1] = word === other
                ? rows[i][j] + 1
                : Math.max(rows[i][j + 1], rows[i + 1][j]);
        });
    });
    return Math.round(100 * rows[a.length][b.length] / Math.max(a.length, b.length));
}

const key = "trenirovka.v1.speaking";
const errors = {
    "not-allowed": "Разрешите доступ к микрофону в настройках сайта.",
    "service-not-allowed": "Браузер запретил распознавание речи.",
    "audio-capture": "Проверьте подключение микрофона и доступ к нему.",
    "no-speech": "Речь не распознана. Попробуйте ещё раз.",
    network: "Проверьте подключение к интернету и доступность распознавания речи.",
};

export default function Gapirish({ onFinish }) {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const [index, setIndex] = useState(() => Number(localStorage.getItem(key)));
    const [listening, setListening] = useState(false);
    const [spoken, setSpoken] = useState("");
    const [error, setError] = useState("");
    const mic = useRef(null);
    const [text, translation] = phrases[index] || [];
    const percent = spoken ? matchPercent(text, spoken) : 0;

    useEffect(() => {
        return () => {
            const active = mic.current;
            mic.current = null;
            active?.abort();
        };
    }, []);

    function listen() {
        if (mic.current) {
            mic.current.stop();
            return;
        }
        setError("");
        setSpoken("");
        window.speechSynthesis?.cancel();
        try {
            const recognition = new Recognition();
            mic.current = recognition;
            recognition.lang = "en-US";
            recognition.continuous = false;
            recognition.interimResults = false;
            let received = false;
            recognition.onresult = event => {
                if (mic.current !== recognition) return;
                received = true;
                setSpoken(event.results[0][0].transcript);
            };
            recognition.onerror = event => {
                if (mic.current !== recognition) return;
                received = true;
                setError(errors[event.error] || "Не удалось распознать речь. Попробуйте ещё раз.");
                mic.current = null;
                setListening(false);
            };
            recognition.onend = () => {
                if (mic.current !== recognition) return;
                if (!received) setError(errors["no-speech"]);
                mic.current = null;
                setListening(false);
            };
            setListening(true);
            recognition.start();
        } catch {
            mic.current = null;
            setListening(false);
            setError("Не удалось включить микрофон. Проверьте разрешения сайта и HTTPS.");
        }
    }

    function move(next) {
        localStorage.setItem(key, String(next));
        setIndex(next);
        setSpoken("");
        setError("");
    }

    if (!text) return (
        <section className={panel}>
            <h2 className="text-[24px] font-black">Все {phrases.length} фраз пройдены!</h2>
            <button className={secondary} onClick={() => move(0)}>ПОВТОРИТЬ</button>
            <button className={button} onClick={onFinish}>ЗАВЕРШИТЬ</button>
        </section>
    );

    return (
        <section className={panel + " text-center font-bold"}>
            <Progress value={index} total={phrases.length} />
            <p>Фраза {index + 1} из {phrases.length}</p>
            <h2 className="text-[24px] font-black">{text}</h2>
            <p className="text-[18px] text-[#777777]">{translation}</p>
            <AudioButton text={text} disabled={listening} />
            {!Recognition ? <p>Этот браузер не поддерживает распознавание речи. Попробуйте другой браузер.</p> : (
                <>
                    <p>{listening ? "Слушаю… Нажмите, чтобы остановить." : "Нажмите на микрофон и произнесите фразу."}</p>
                    <button onClick={listen} aria-label={listening ? "Остановить" : "Включить микрофон"}
                        className={"mx-auto cursor-pointer rounded-full p-[28px] text-[42px] text-white transition-all duration-200 active:translate-y-[4px] active:shadow-none " + (listening ? "animate-pulse bg-[#ff4b4b]" : "bg-[#58cc02] shadow-[0_4px_0_#46a302]")}>
                        {listening ? <FaStop /> : <FaMicrophone />}
                    </button>
                    {error && <p role="alert" className="text-[#ce3030]">{error}</p>}
                    {spoken && <div role="status">
                        <p>Вы сказали «{spoken}»</p>
                        <p className={percent === 100 ? "text-[#2b6c00]" : "text-[#ce3030]"}>Совпадение текста — {percent}%</p>
                        {percent !== 100 && <p>Попробуйте ещё раз.</p>}
                    </div>}
                    {percent === 100 && <button disabled={listening} className={button} onClick={() => move(index + 1)}>ПРОДОЛЖИТЬ</button>}
                </>
            )}
        </section>
    );
}
