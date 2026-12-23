import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaBookOpen,
  FaLock,
  FaCheck,
  FaStar,
  FaArrowRight,
  FaTrophy,
  FaKiwiBird,
} from "react-icons/fa6";
import { useUser } from "../Context/UserContext";

const lessons = [
  {
    title: "Приветствия",
    level: "Начальный уровень",
    questions: [
      { q: "Hello", options: ["Привет", "Пока", "Спасибо", "Пожалуйста"], correct: 0 },
      { q: "Good morning", options: ["Добрый вечер", "Доброе утро", "Спокойной ночи", "До свидания"], correct: 1 },
      { q: "Thank you", options: ["Извините", "Привет", "Спасибо", "Пока"], correct: 2 },
      { q: "Goodbye", options: ["Здравствуйте", "Пожалуйста", "Спасибо", "До свидания"], correct: 3 },
      { q: "Please", options: ["Пожалуйста", "Привет", "Доброе утро", "Извините"], correct: 0 },
    ],
  },
  {
    title: "Знакомство",
    level: "Начальный уровень",
    questions: [
      { q: "What is your name?", options: ["Где ты живёшь?", "Как тебя зовут?", "Сколько тебе лет?", "Как дела?"], correct: 1 },
      { q: "My name is John", options: ["Я люблю Джона", "Это мой друг", "Меня зовут Джон", "Я Джон?"], correct: 2 },
      { q: "How old are you?", options: ["Сколько тебе лет?", "Кто ты?", "Где ты?", "Как тебя зовут?"], correct: 0 },
      { q: "Nice to meet you", options: ["До встречи", "Как дела?", "Я рад", "Приятно познакомиться"], correct: 3 },
      { q: "Where are you from?", options: ["Куда ты идёшь?", "Откуда ты?", "Где твой дом?", "Кто ты?"], correct: 1 },
    ],
  },
  {
    title: "Семья и друзья",
    level: "Средний уровень",
    questions: [
      { q: "My mother is kind", options: ["Моя мама добрая", "Моя сестра добрая", "Мой отец добрый", "Моя мама дома"], correct: 0 },
      { q: "Brother", options: ["Сестра", "Отец", "Брат", "Дедушка"], correct: 2 },
      { q: "I have two sisters", options: ["У меня два брата", "У меня две сестры", "У меня есть мама", "У меня три сестры"], correct: 1 },
      { q: "My best friend", options: ["Мой учитель", "Мой брат", "Мой отец", "Мой лучший друг"], correct: 3 },
      { q: "Parents", options: ["Родители", "Друзья", "Дети", "Сёстры"], correct: 0 },
    ],
  },
  {
    title: "Еда и напитки",
    level: "Средний уровень",
    questions: [
      { q: "I would like some water", options: ["Я хочу немного воды", "Я пью молоко", "Я люблю чай", "Мне нужна еда"], correct: 0 },
      { q: "Delicious", options: ["Горький", "Вкусный", "Холодный", "Горячий"], correct: 1 },
      { q: "Could I have the menu?", options: ["Где кухня?", "Сколько стоит?", "Можно меню?", "Я хочу домой"], correct: 2 },
      { q: "Vegetables", options: ["Фрукты", "Напитки", "Мясо", "Овощи"], correct: 3 },
      { q: "The bill, please", options: ["Счёт, пожалуйста", "Воду, пожалуйста", "Меню, пожалуйста", "Спасибо"], correct: 0 },
    ],
  },
  {
    title: "Повседневная жизнь",
    level: "Продвинутый уровень",
    questions: [
      { q: "I usually wake up at seven", options: ["Я обычно ложусь в семь", "Я обычно просыпаюсь в семь", "Я работаю до семи", "Я сплю семь часов"], correct: 1 },
      { q: "Although it was raining, we went outside", options: ["Потому что шёл дождь", "Когда закончился дождь", "Хотя шёл дождь, мы вышли на улицу", "Мы остались дома"], correct: 2 },
      { q: "I have been learning English", options: ["Я изучаю английский уже некоторое время", "Я не знаю английский", "Я учил английский вчера", "Я буду учить английский"], correct: 0 },
      { q: "She is responsible for this project", options: ["Она участвует в проекте", "Она любит проект", "Она начала проект", "Она ответственна за этот проект"], correct: 3 },
      { q: "Despite being tired, he continued working", options: ["Он закончил работу", "Несмотря на усталость, он продолжил работать", "Он начал отдыхать", "Он не хотел работать"], correct: 1 },
    ],
  },
  {
    title: "Итоговый экзамен",
    level: "Высокий уровень",
    questions: [
      { q: "If I had known, I would have helped", options: ["Если бы я знал, я бы помог", "Я уже помог", "Я не хочу помогать", "Я буду помогать"], correct: 0 },
      { q: "She has been working here since 2020", options: ["Она работала здесь вчера", "Она работает здесь с 2020 года", "Она начнёт работать в 2020", "Она не работает здесь"], correct: 1 },
      { q: "The meeting was postponed due to bad weather", options: ["Встреча была отменена навсегда", "Встреча началась раньше", "Встречу перенесли из-за плохой погоды", "Встреча прошла успешно"], correct: 2 },
      { q: "I wish I could speak English fluently", options: ["Я свободно говорю", "Я не хочу говорить", "Я изучаю русский", "Хотел бы я свободно говорить по-английски"], correct: 3 },
      { q: "By the time we arrived, they had already left", options: ["К нашему приезду они уже ушли", "Они только приехали", "Мы ждали их", "Они остались дома"], correct: 0 },
    ],
  },
];
const STORAGE_KEY = "duolingo_interactive_progress";

function getSavedProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && Array.isArray(saved.completed) ? saved : { completed: [] };
  } catch {
    return { completed: [] };
  }
}

export default function Vazifalar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addXp, addGems } = useUser();

  const [progress, setProgress] = useState(getSavedProgress);
  const [activeLesson, setActiveLesson] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState(0);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    const lessonName = location.state?.lessonName;
    if (lessonName) {
      const foundIndex = lessons.findIndex(
        (l) => l.title.toLowerCase() === lessonName.toLowerCase()
      );
      setActiveLesson(foundIndex !== -1 ? foundIndex : 0);
      setQuestionIndex(0);
      setSelected(null);
      setCorrectAnswers(0);
      setFinished(false);
    }
  }, [location.state]);

  const unlocked = Math.min(progress.completed.length, lessons.length - 1);
  const currentLesson = lessons[activeLesson];
  const question = currentLesson?.questions[questionIndex];

  function startLesson(index) {
    if (index > unlocked) return;

    setActiveLesson(index);
    setQuestionIndex(0);
    setSelected(null);
    setCorrectAnswers(0);
    setFinished(false);
  }

  function nextQuestion() {
    if (selected === null) return;

    const isCorrect = selected === question.correct;
    const newScore = correctAnswers + (isCorrect ? 1 : 0);

    setCorrectAnswers(newScore);

    if (questionIndex === currentLesson.questions.length - 1) {
      setResult(newScore);
      setFinished(true);

      const earnedXp = newScore * 10;
      if (earnedXp > 0 && addXp) {
        addXp(earnedXp);
      }
      if (addGems) {
        addGems(10);
      }

      setProgress((old) => {
        if (old.completed.includes(activeLesson)) return old;

        return {
          ...old,
          completed: [...old.completed, activeLesson].sort((a, b) => a - b),
        };
      });
    } else {
      setQuestionIndex((old) => old + 1);
      setSelected(null);
    }
  }

  function goHome() {
    setActiveLesson(null);
    setFinished(false);
    navigate("/home");
  }

  const percentage = Math.round(
    (progress.completed.length / lessons.length) * 100
  );

  return (
    <div className="w-full">
      {!currentLesson ? (
        <>
          <div className="mb-8">
            <h1 className="text-[28px] font-black text-[#3c3c3c]">
              Задания
            </h1>
            <p className="mt-2 text-sm font-semibold text-[#afafaf]">
              Пройдите все 6 уроков и проверьте свои знания английского языка.
            </p>
          </div>

          <div className="mb-8 rounded-2xl border-2 border-[#e5e5e5] p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="font-black text-[#3c3c3c]">
                  Интерактивный урок
                </p>
                <p className="text-sm font-semibold text-[#afafaf]">
                  Ваш прогресс обучения
                </p>
              </div>
              <FaBookOpen className="text-3xl text-[#58cc02]" />
            </div>

            <div className="mb-2 flex justify-between text-sm font-extrabold">
              <span>{progress.completed.length} / 6 уроков</span>
              <span className="text-[#58cc02]">{percentage}%</span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-[#e5e5e5]">
              <div
                className="h-full rounded-full bg-[#58cc02] transition-all"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ddf4ff] text-2xl text-[#1cb0f6]">
              <FaKiwiBird />
            </div>
            <div>
              <h2 className="text-xl font-black">Интерактивный урок</h2>
              <p className="text-xs font-bold text-[#afafaf]">
                6 последовательных уроков
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {lessons.map((lesson, index) => {
              const isDone = progress.completed.includes(index);
              const isLocked = index > unlocked;

              return (
                <div
                  key={lesson.title}
                  className={`flex items-center gap-4 rounded-2xl border-2 p-4 transition-all ${isLocked
                      ? "border-[#eeeeee] bg-[#f8f8f8] opacity-60"
                      : isDone
                        ? "border-[#b7eb91] bg-[#f5fff0]"
                        : "border-[#84d8ff] bg-white"
                    }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl text-white ${isDone
                        ? "bg-[#58cc02]"
                        : isLocked
                          ? "bg-[#afafaf]"
                          : "bg-[#1cb0f6]"
                      }`}
                  >
                    {isDone ? <FaCheck /> : isLocked ? <FaLock /> : index + 1}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-black text-[#3c3c3c]">
                      {lesson.title}
                    </h3>
                    <p className="text-xs font-bold text-[#afafaf]">
                      {lesson.level} · 5 вопросов
                    </p>
                    {isDone && (
                      <p className="mt-1 text-xs font-extrabold text-[#58cc02]">
                        Урок завершён
                      </p>
                    )}
                  </div>

                  <button
                    disabled={isLocked}
                    onClick={() => startLesson(index)}
                    className={`shrink-0 rounded-xl border-b-4 px-4 py-2 text-xs font-black transition-all active:translate-y-1 active:border-b-0 ${isLocked
                        ? "cursor-not-allowed border-[#dddddd] bg-[#eeeeee] text-[#999999]"
                        : isDone
                          ? "border-[#d9a600] bg-[#ffc800] text-white"
                          : "border-[#45a900] bg-[#58cc02] text-white hover:bg-[#4db800]"
                      }`}
                  >
                    {isDone ? "ПОВТОРИТЬ" : isLocked ? <FaLock /> : "НАЧАТЬ"}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : finished ? (
        <div className="mx-auto flex max-w-[500px] flex-col items-center py-12 text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#fff5d6] text-5xl text-[#ffc800]">
            <FaTrophy />
          </div>

          <h1 className="mb-3 text-3xl font-black text-[#3c3c3c]">
            Поздравляем!
          </h1>

          <p className="mb-6 font-semibold text-[#afafaf]">
            Вы завершили урок «{currentLesson.title}»
          </p>

          <div className="mb-6 w-full rounded-2xl border-2 border-[#e5e5e5] p-6">
            <p className="mb-2 text-sm font-extrabold text-[#afafaf]">
              ВАШ РЕЗУЛЬТАТ
            </p>
            <p className="text-5xl font-black text-[#58cc02]">
              {result}/{currentLesson.questions.length}
            </p>
            <p className="mt-2 font-bold text-[#3c3c3c]">
              {Math.round((result / currentLesson.questions.length) * 100)}% правильных ответов
            </p>
          </div>

          <div className="mb-6 flex items-center gap-2 font-extrabold text-[#ffc800]">
            <FaStar />
            +{result * 10} XP · +10 💎
          </div>

          {activeLesson < lessons.length - 1 && (
            <p className="mb-5 font-bold text-[#58cc02]">
              Следующий урок теперь открыт!
            </p>
          )}

          {activeLesson === lessons.length - 1 && (
            <p className="mb-5 font-bold text-[#58cc02]">
              Вы прошли все 6 уроков! Отличная работа!
            </p>
          )}

          <button
            onClick={goHome}
            className="w-full cursor-pointer rounded-xl border-b-4 border-[#45a900] bg-[#58cc02] py-4 font-black text-white transition-all hover:bg-[#4db800] active:translate-y-1 active:border-b-0"
          >
            OK
          </button>
        </div>
      ) : (
        <>
          <div className="mb-8 flex items-center justify-between">
            <button
              onClick={() => setActiveLesson(null)}
              className="cursor-pointer text-sm font-black text-[#afafaf] hover:text-[#3c3c3c]"
            >
              ✕ ВЫХОД
            </button>
            <span className="font-black text-[#58cc02]">
              УРОК {activeLesson + 1} / 6
            </span>
          </div>

          <div className="mb-8 h-3 overflow-hidden rounded-full bg-[#e5e5e5]">
            <div
              className="h-full rounded-full bg-[#58cc02] transition-all"
              style={{
                width: `${((questionIndex + 1) / currentLesson.questions.length) * 100}%`,
              }}
            />
          </div>

          <h2 className="mb-2 text-2xl font-black text-[#3c3c3c]">
            {currentLesson.title}
          </h2>

          <p className="mb-8 font-semibold text-[#afafaf]">
            Переведите предложение на русский язык:
          </p>

          <div className="mb-8 rounded-2xl border-2 border-[#e5e5e5] p-6">
            <div className="mb-4 flex items-center gap-3">
              <FaBookOpen className="text-2xl text-[#1cb0f6]" />
              <span className="text-xs font-black text-[#afafaf]">
                ВОПРОС {questionIndex + 1} ИЗ 5
              </span>
            </div>

            <h3 className="text-2xl font-black text-[#3c3c3c]">
              {question.q}
            </h3>
          </div>

          <div className="flex flex-col gap-3">
            {question.options.map((option, index) => (
              <button
                key={option}
                onClick={() => setSelected(index)}
                className={`cursor-pointer rounded-xl border-2 p-4 text-left font-bold transition-all ${selected === index
                    ? "border-[#1cb0f6] bg-[#ddf4ff] text-[#1cb0f6]"
                    : "border-[#e5e5e5] bg-white text-[#3c3c3c] hover:bg-[#f7f7f7]"
                  }`}
              >
                <span className="mr-3 text-[#afafaf]">
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
              </button>
            ))}
          </div>

          <div className="mt-8 border-t-2 border-[#e5e5e5] pt-6">
            <button
              disabled={selected === null}
              onClick={nextQuestion}
              className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-b-4 py-4 font-black text-white transition-all active:translate-y-1 active:border-b-0 ${selected === null
                  ? "cursor-not-allowed border-[#dddddd] bg-[#e5e5e5]"
                  : "border-[#45a900] bg-[#58cc02] hover:bg-[#4db800]"
                }`}
            >
              {questionIndex === 4 ? "ЗАВЕРШИТЬ УРОК" : "ПРОДОЛЖИТЬ"}
              <FaArrowRight />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
