import { useState } from "react";

const samples = [
    ["She ___ a student.", "am", "is", "are", "be", "is", "С she используем is."],
    ["I ___ happy.", "am", "is", "are", "be", "am", "С I используем am."],
    ["They ___ friends.", "is", "am", "be", "are", "are", "С they используем are."],
    ["He ___ football every day.", "play", "playing", "plays", "to play", "plays", "В Present Simple с he добавляем -s."],
    ["I have ___ apple.", "a", "an", "two", "some", "an", "Перед гласным звуком ставим an."],
    ["We ___ like tea.", "do not", "does not", "is not", "are not", "do not", "Для отрицания с we используем do not."],
    ["___ she speak English?", "Is", "Do", "Are", "Does", "Does", "В вопросе с she ставим does перед подлежащим."],
    ["There ___ two cats here.", "am", "is", "are", "be", "are", "Для нескольких предметов используем there are."],
    ["My brother can ___ fast.", "swims", "swim", "swimming", "swam", "swim", "После can нужен глагол в начальной форме."],
    ["I saw three ___ yesterday.", "child", "childs", "children", "childes", "children", "Множественное число child — children."],
    ["She is ___ a book now.", "read", "reads", "to read", "reading", "reading", "Для действия сейчас используем is и глагол с -ing."],
    ["We ___ to school yesterday.", "went", "go", "goes", "going", "went", "Yesterday указывает на прошлое. Прошедшая форма go — went."],
].map(([text, a, b, c, d, answer, hint], index) => ({
    id: "grammar-" + index, text, options: [a, b, c, d], answer, hint
}));

const mistakeKey = "trenirovka.v1.mistakes";

export function MistakeCount() {
    const count = getMistakes().length;
    const forms = { one: "ошибка", few: "ошибки", many: "ошибок" };
    const label = count + " " + forms[new Intl.PluralRules("ru").select(count)];
    return label;
}

function getMistakes() {
    return JSON.parse(localStorage.getItem(mistakeKey)) ?? samples;
}

function saveAnswer(question, correct, review) {
    const mistakes = getMistakes().filter(item => item.id !== question.id);
    if (!correct) {
        mistakes.push(question);
        if (!review) {
            const reviewKey = "trenirovka.v1.review";
            const saved = JSON.parse(localStorage.getItem(reviewKey));
            if (saved?.done) localStorage.setItem(reviewKey, JSON.stringify({ ...saved, restart: true }));
        }
    }
    if (review || !correct) localStorage.setItem(mistakeKey, JSON.stringify(mistakes));
}

export const button = "flex w-full cursor-pointer items-center justify-center gap-[8px] rounded-[16px] bg-[#58cc02] px-[12px] py-[15px] text-[16px] font-black text-white shadow-[0_4px_0_#46a302] transition-all duration-200 hover:bg-[#61e002] active:translate-y-[4px] active:shadow-none disabled:cursor-not-allowed disabled:bg-[#e5e5e5] disabled:text-[#777777] disabled:shadow-none";
export const secondary = "flex cursor-pointer items-center justify-center gap-[8px] rounded-[16px] border-[2px] border-[#e5e5e5] bg-white px-[14px] py-[12px] font-black text-[#1cb0f6] shadow-[0_4px_0_#e5e5e5] transition-all duration-200 hover:bg-[#eefaff] active:translate-y-[4px] active:shadow-none disabled:opacity-50";
export const panel = "flex flex-col gap-[20px] rounded-[20px] border-[2px] border-[#e5e5e5] bg-white p-[16px] sm:p-[25px]";

export function Progress({ value, total }) {
    return (
        <div className="h-[14px] overflow-hidden rounded-[16px] bg-[#e5e5e5]">
            <div className="h-full rounded-[16px] bg-[#58cc02] transition-all duration-200" style={{ width: (total ? value / total * 100 : 0) + "%" }} />
        </div>
    );
}

function start(questions) {
    return { questions, index: 0, score: 0, checked: "", xp: 0, totalXp: 0 };
}

export function Quiz({ questions, AudioButton, onFinish }) {
    const review = !AudioButton;
    const key = review ? "trenirovka.v1.review" : "trenirovka.v1.listening";
    const [game, setGame] = useState(() => {
        const saved = JSON.parse(localStorage.getItem(key));
        if (saved?.restart) {
            return { ...start(questions), totalXp: saved.totalXp, last: saved.last };
        }
        return saved || start(questions);
    });
    const [choice, setChoice] = useState(game.checked);
    const { index, score, checked, done } = game;
    const total = game.questions.length;
    const question = game.questions[index];

    function update(next) {
        localStorage.setItem(key, JSON.stringify(next));
        setGame(next);
    }

    function check() {
        if (!choice || checked) return;
        const correct = choice === question.answer;
        saveAnswer(question, correct, review);
        update({ ...game, checked: choice, score: score + Number(correct) });
    }

    function next() {
        if (index + 1 === total) {
            const xp = score * 2;
            update({ ...game, done: true, xp, totalXp: game.totalXp + xp, last: { score, total, xp } });
        } else {
            update({ ...game, index: index + 1, checked: "" });
        }
        setChoice("");
    }

    function repeat() {
        const remaining = review ? getMistakes() : questions;
        update({ ...start(remaining.length ? remaining : game.questions), totalXp: game.totalXp, last: game.last });
        setChoice("");
    }

    function finish() {
        update({ ...game, restart: true });
        onFinish();
    }

    if (!total) return <div className={panel}>Все ошибки исправлены!<button className={button} onClick={finish}>ЗАВЕРШИТЬ</button></div>;

    if (done) return (
        <section className={panel}>
            <h2 className="text-[24px] font-black">Результат — {Math.round(score / total * 100)}%</h2>
            <Progress value={score} total={total} />
            <p className="font-bold text-[#2b6c00]">Правильные ответы — {score}</p>
            <p className="font-bold text-[#ff4b4b]">Ошибки — {total - score}</p>
            <p className="text-[18px] font-extrabold">Получено XP — {game.xp}</p>
            <button className={secondary} onClick={repeat}>ПОВТОРИТЬ</button>
            <button className={button} onClick={finish}>ЗАВЕРШИТЬ</button>
        </section>
    );

    function color(option) {
        if (checked && option === question.answer) return "border-[#58cc02] bg-[#efffd9] text-[#2b6c00]";
        if (checked && option === checked) return "border-[#ff4b4b] bg-[#ffecec] text-[#ce3030]";
        if (option === choice) return "border-[#1cb0f6] bg-[#ddf4ff]";
        return "border-[#e5e5e5] hover:bg-[#f7f7f7]";
    }

    return (
        <section className={panel}>
            <Progress value={index + Number(!!checked)} total={total} />
            <p className="font-bold text-[#777777]">Вопрос {index + 1} из {total} · Верно {score}</p>
            <h2 className="text-[18px] font-extrabold">{review ? "Выберите правильный ответ" : "Послушайте и выберите перевод"}</h2>
            {review ? <p className="text-[24px] font-black">{question.text}</p> : <AudioButton key={index} text={question.text} large />}
            <div className="grid gap-[12px] sm:grid-cols-2">
                {question.options.map((option, i) => (
                    <button key={option} disabled={!!checked} aria-pressed={choice === option} onClick={() => setChoice(option)}
                        className={"cursor-pointer rounded-[16px] border-[2px] p-[14px] text-left text-[16px] font-bold transition-all duration-200 active:translate-y-[4px] active:shadow-none " + color(option)}>
                        {i + 1}. {option}
                    </button>
                ))}
            </div>
            {checked && (
                <div role="status" className="font-bold">
                    <p className={checked === question.answer ? "text-[#2b6c00]" : "text-[#ff4b4b]"}>{checked === question.answer ? "Верно!" : "Ошибка"}</p>
                    <p>Правильный ответ — {question.answer}</p>
                    <p className="mt-[8px] text-[#777777]">{question.hint}</p>
                </div>
            )}
            <button className={button} disabled={!choice} onClick={checked ? next : check}>{checked ? "ПРОДОЛЖИТЬ" : "ПРОВЕРИТЬ"}</button>
        </section>
    );
}

export default function Xatolar({ onFinish }) {
    return <Quiz questions={getMistakes()} onFinish={onFinish} />;
}
