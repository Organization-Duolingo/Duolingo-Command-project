import { useState } from "react";
import { FaBookOpen, FaStar, FaCheck, FaRandom } from "react-icons/fa";
import { Progress, button, secondary, panel } from "./Xatolar";
import { AudioButton } from "./Tinglash";

const words = [
    { id: 1, english: "Apple", russian: "Яблоко", category: "Еда" },
    { id: 2, english: "Bread", russian: "Хлеб", category: "Еда" },
    { id: 3, english: "Cheese", russian: "Сыр", category: "Еда" },
    { id: 4, english: "Milk", russian: "Молоко", category: "Еда" },
    { id: 5, english: "Egg", russian: "Яйцо", category: "Еда" },
    { id: 6, english: "Rice", russian: "Рис", category: "Еда" },
    { id: 7, english: "Soup", russian: "Суп", category: "Еда" },
    { id: 8, english: "Fish", russian: "Рыба", category: "Еда" },
    { id: 9, english: "Potato", russian: "Картофель", category: "Еда" },
    { id: 10, english: "Carrot", russian: "Морковь", category: "Еда" },
    { id: 11, english: "Banana", russian: "Банан", category: "Еда" },
    { id: 12, english: "Butter", russian: "Масло", category: "Еда" },
    { id: 13, english: "Cat", russian: "Кошка", category: "Животные" },
    { id: 14, english: "Dog", russian: "Собака", category: "Животные" },
    { id: 15, english: "Horse", russian: "Лошадь", category: "Животные" },
    { id: 16, english: "Lion", russian: "Лев", category: "Животные" },
    { id: 17, english: "Tiger", russian: "Тигр", category: "Животные" },
    { id: 18, english: "Bear", russian: "Медведь", category: "Животные" },
    { id: 19, english: "Rabbit", russian: "Кролик", category: "Животные" },
    { id: 20, english: "Fox", russian: "Лиса", category: "Животные" },
    { id: 21, english: "Wolf", russian: "Волк", category: "Животные" },
    { id: 22, english: "Elephant", russian: "Слон", category: "Животные" },
    { id: 23, english: "Cow", russian: "Корова", category: "Животные" },
    { id: 24, english: "Duck", russian: "Утка", category: "Животные" },
    { id: 25, english: "Mother", russian: "Мать", category: "Семья" },
    { id: 26, english: "Father", russian: "Отец", category: "Семья" },
    { id: 27, english: "Sister", russian: "Сестра", category: "Семья" },
    { id: 28, english: "Brother", russian: "Брат", category: "Семья" },
    { id: 29, english: "Daughter", russian: "Дочь", category: "Семья" },
    { id: 30, english: "Son", russian: "Сын", category: "Семья" },
    { id: 31, english: "Grandmother", russian: "Бабушка", category: "Семья" },
    { id: 32, english: "Grandfather", russian: "Дедушка", category: "Семья" },
    { id: 33, english: "Aunt", russian: "Тётя", category: "Семья" },
    { id: 34, english: "Uncle", russian: "Дядя", category: "Семья" },
    { id: 35, english: "Niece", russian: "Племянница", category: "Семья" },
    { id: 36, english: "Nephew", russian: "Племянник", category: "Семья" },
    { id: 37, english: "Book", russian: "Книга", category: "Школа" },
    { id: 38, english: "Teacher", russian: "Учитель", category: "Школа" },
    { id: 39, english: "Student", russian: "Ученик", category: "Школа" },
    { id: 40, english: "Pen", russian: "Ручка", category: "Школа" },
    { id: 41, english: "Pencil", russian: "Карандаш", category: "Школа" },
    { id: 42, english: "Notebook", russian: "Тетрадь", category: "Школа" },
    { id: 43, english: "Desk", russian: "Парта", category: "Школа" },
    { id: 44, english: "Lesson", russian: "Урок", category: "Школа" },
    { id: 45, english: "Homework", russian: "Домашнее задание", category: "Школа" },
    { id: 46, english: "Exam", russian: "Экзамен", category: "Школа" },
    { id: 47, english: "Ruler", russian: "Линейка", category: "Школа" },
    { id: 48, english: "Classroom", russian: "Класс", category: "Школа" },
    { id: 49, english: "Office", russian: "Офис", category: "Работа" },
    { id: 50, english: "Job", russian: "Работа", category: "Работа" },
    { id: 51, english: "Salary", russian: "Зарплата", category: "Работа" },
    { id: 52, english: "Manager", russian: "Руководитель", category: "Работа" },
    { id: 53, english: "Meeting", russian: "Совещание", category: "Работа" },
    { id: 54, english: "Team", russian: "Команда", category: "Работа" },
    { id: 55, english: "Project", russian: "Проект", category: "Работа" },
    { id: 56, english: "Report", russian: "Отчёт", category: "Работа" },
    { id: 57, english: "Colleague", russian: "Коллега", category: "Работа" },
    { id: 58, english: "Contract", russian: "Договор", category: "Работа" },
    { id: 59, english: "Client", russian: "Клиент", category: "Работа" },
    { id: 60, english: "Deadline", russian: "Крайний срок", category: "Работа" },
    { id: 61, english: "Airport", russian: "Аэропорт", category: "Путешествия" },
    { id: 62, english: "Ticket", russian: "Билет", category: "Путешествия" },
    { id: 63, english: "Hotel", russian: "Отель", category: "Путешествия" },
    { id: 64, english: "Passport", russian: "Паспорт", category: "Путешествия" },
    { id: 65, english: "Train", russian: "Поезд", category: "Путешествия" },
    { id: 66, english: "Plane", russian: "Самолёт", category: "Путешествия" },
    { id: 67, english: "Suitcase", russian: "Чемодан", category: "Путешествия" },
    { id: 68, english: "Map", russian: "Карта", category: "Путешествия" },
    { id: 69, english: "Beach", russian: "Пляж", category: "Путешествия" },
    { id: 70, english: "Journey", russian: "Путешествие", category: "Путешествия" },
    { id: 71, english: "Station", russian: "Станция", category: "Путешествия" },
    { id: 72, english: "Guide", russian: "Гид", category: "Путешествия" },
    { id: 73, english: "Football", russian: "Футбол", category: "Спорт" },
    { id: 74, english: "Tennis", russian: "Теннис", category: "Спорт" },
    { id: 75, english: "Basketball", russian: "Баскетбол", category: "Спорт" },
    { id: 76, english: "Swimming", russian: "Плавание", category: "Спорт" },
    { id: 77, english: "Running", russian: "Бег", category: "Спорт" },
    { id: 78, english: "Ball", russian: "Мяч", category: "Спорт" },
    { id: 79, english: "Coach", russian: "Тренер", category: "Спорт" },
    { id: 80, english: "Stadium", russian: "Стадион", category: "Спорт" },
    { id: 81, english: "Race", russian: "Гонка", category: "Спорт" },
    { id: 82, english: "Medal", russian: "Медаль", category: "Спорт" },
    { id: 83, english: "Boxing", russian: "Бокс", category: "Спорт" },
    { id: 84, english: "Cycling", russian: "Велоспорт", category: "Спорт" },
    { id: 85, english: "Red", russian: "Красный", category: "Цвета" },
    { id: 86, english: "Blue", russian: "Синий", category: "Цвета" },
    { id: 87, english: "Green", russian: "Зелёный", category: "Цвета" },
    { id: 88, english: "Yellow", russian: "Жёлтый", category: "Цвета" },
    { id: 89, english: "White", russian: "Белый", category: "Цвета" },
    { id: 90, english: "Black", russian: "Чёрный", category: "Цвета" },
    { id: 91, english: "Orange", russian: "Оранжевый", category: "Цвета" },
    { id: 92, english: "Purple", russian: "Фиолетовый", category: "Цвета" },
    { id: 93, english: "Pink", russian: "Розовый", category: "Цвета" },
    { id: 94, english: "Brown", russian: "Коричневый", category: "Цвета" },
    { id: 95, english: "Gray", russian: "Серый", category: "Цвета" },
    { id: 96, english: "Turquoise", russian: "Бирюзовый", category: "Цвета" },
    { id: 97, english: "One", russian: "Один", category: "Числа" },
    { id: 98, english: "Two", russian: "Два", category: "Числа" },
    { id: 99, english: "Three", russian: "Три", category: "Числа" },
    { id: 100, english: "Four", russian: "Четыре", category: "Числа" },
    { id: 101, english: "Five", russian: "Пять", category: "Числа" },
    { id: 102, english: "Six", russian: "Шесть", category: "Числа" },
    { id: 103, english: "Seven", russian: "Семь", category: "Числа" },
    { id: 104, english: "Eight", russian: "Восемь", category: "Числа" },
    { id: 105, english: "Nine", russian: "Девять", category: "Числа" },
    { id: 106, english: "Ten", russian: "Десять", category: "Числа" },
    { id: 107, english: "Eleven", russian: "Одиннадцать", category: "Числа" },
    { id: 108, english: "Twelve", russian: "Двенадцать", category: "Числа" },
    { id: 109, english: "Shirt", russian: "Рубашка", category: "Одежда" },
    { id: 110, english: "Dress", russian: "Платье", category: "Одежда" },
    { id: 111, english: "Skirt", russian: "Юбка", category: "Одежда" },
    { id: 112, english: "Jacket", russian: "Куртка", category: "Одежда" },
    { id: 113, english: "Coat", russian: "Пальто", category: "Одежда" },
    { id: 114, english: "Shoes", russian: "Туфли", category: "Одежда" },
    { id: 115, english: "Socks", russian: "Носки", category: "Одежда" },
    { id: 116, english: "Hat", russian: "Шляпа", category: "Одежда" },
    { id: 117, english: "Scarf", russian: "Шарф", category: "Одежда" },
    { id: 118, english: "Gloves", russian: "Перчатки", category: "Одежда" },
    { id: 119, english: "Jeans", russian: "Джинсы", category: "Одежда" },
    { id: 120, english: "Sweater", russian: "Свитер", category: "Одежда" },
];

const categories = ["Все", ...new Set(words.map(word => word.category))];
const key = "trenirovka.v1.words";

function normalize(value) {
    return value.toLowerCase().replaceAll("ё", "е").trim();
}

export default function Lugat() {
    const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem(key)) || { favorites: [], learned: [] });
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("Все");
    const [favoritesOnly, setFavoritesOnly] = useState(false);
    const [cards, setCards] = useState(false);
    const [order, setOrder] = useState(words);
    const [index, setIndex] = useState(0);
    const [flipped, setFlipped] = useState(false);

    const filtered = order.filter(word =>
        (category === "Все" || word.category === category) &&
        (!favoritesOnly || saved.favorites.includes(word.id)) &&
        normalize(word.english + " " + word.russian).includes(normalize(search))
    );
    const current = filtered[index];

    function move(position) {
        setFlipped(false);
        setIndex((position + filtered.length) % filtered.length || 0);
    }

    function mark(field, id, active) {
        const ids = saved[field].filter(item => item !== id);
        if (active) ids.push(id);
        const next = { ...saved, [field]: ids };
        setSaved(next);
        localStorage.setItem(key, JSON.stringify(next));
        if (favoritesOnly && field === "favorites") move(0);
    }

    function shuffle() {
        const mixed = [...order];
        for (let i = mixed.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
        }
        setOrder(mixed);
        move(0);
    }

    function favorite(word) {
        const selected = saved.favorites.includes(word.id);
        return (
            <button aria-label={"Избранное — " + word.english} aria-pressed={selected} className={secondary} onClick={() => mark("favorites", word.id, !selected)}>
                <FaStar className={selected ? "text-[#ffc800]" : "text-[#aaa]"} />
            </button>
        );
    }

    function rate(known) {
        mark("learned", current.id, known);
        move(index + 1);
    }

    return (
        <section className="flex flex-col gap-[20px] font-bold">
            <p>{saved.learned.length} / {words.length} слов изучено</p>
            <Progress value={saved.learned.length} total={words.length} />
            <div className="grid gap-[12px] sm:grid-cols-2">
                <input type="search" aria-label="Поиск" placeholder="Поиск по слову или переводу" value={search}
                    className="min-w-0 rounded-[16px] border-[2px] border-[#e5e5e5] p-[12px]"
                    onChange={event => { setSearch(event.target.value); move(0); }} />
                <select aria-label="Категория" value={category} className="min-w-0 rounded-[16px] border-[2px] border-[#e5e5e5] bg-white p-[12px]"
                    onChange={event => { setCategory(event.target.value); move(0); }}>
                    {categories.map(item => <option key={item}>{item}</option>)}
                </select>
                <button className={secondary} aria-pressed={favoritesOnly} onClick={() => { setFavoritesOnly(!favoritesOnly); move(0); }}>
                    <FaStar className={favoritesOnly ? "text-[#ffc800]" : "text-[#aaa]"} /> ИЗБРАННОЕ ({saved.favorites.length})
                </button>
                <button className={secondary} onClick={() => { setCards(!cards); move(0); }}>{cards ? "СПИСОК" : "КАРТОЧКИ"}</button>
            </div>
            {!current ? <p>Слова не найдены. Измените поиск или фильтры.</p> : cards ? (
                <>
                    <div className="flex flex-wrap items-center justify-between gap-[12px]">
                        <span>{index + 1} / {filtered.length}</span>
                        <button className={secondary} disabled={filtered.length < 2} onClick={shuffle}><FaRandom /> ПЕРЕМЕШАТЬ</button>
                    </div>
                    <div className={panel}>
                        <button className="flex min-h-[200px] cursor-pointer flex-col items-center justify-center gap-[20px]" onClick={() => setFlipped(!flipped)}>
                            <FaBookOpen className="text-[52px] text-[#ffc800]" />
                            <span className="max-w-full text-[30px] font-black sm:text-[38px]">{flipped ? current.russian : current.english}</span>
                            <span className="text-[14px] text-[#777777]">Нажмите, чтобы перевернуть</span>
                        </button>
                        <div className="flex flex-wrap justify-center gap-[12px]">
                            <AudioButton text={current.english} />
                            {favorite(current)}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-[12px]">
                        <button className={button} onClick={() => rate(true)}>ЗНАЮ</button>
                        <button className={secondary} onClick={() => rate(false)}>ЕЩЁ УЧУ</button>
                        <button className={secondary} disabled={filtered.length < 2} onClick={() => move(index - 1)}>НАЗАД</button>
                        <button className={secondary} disabled={filtered.length < 2} onClick={() => move(index + 1)}>ДАЛЕЕ</button>
                    </div>
                </>
            ) : filtered.map(word => {
                const known = saved.learned.includes(word.id);
                return (
                    <div key={word.id} className="flex flex-wrap items-center justify-between gap-[14px] rounded-[20px] border-[2px] border-[#e5e5e5] p-[16px]">
                        <div>
                            <h2 className="text-[18px] font-extrabold">{word.english}</h2>
                            <p className="text-[#777777]">{word.russian}</p>
                        </div>
                        <div className="flex flex-wrap gap-[10px]">
                            <AudioButton text={word.english} />
                            {favorite(word)}
                            <button className={secondary} aria-label={"Изучено — " + word.english} aria-pressed={known} onClick={() => mark("learned", word.id, !known)}>
                                <FaCheck className={known ? "text-[#58cc02]" : "text-[#aaa]"} />
                            </button>
                        </div>
                    </div>
                );
            })}
        </section>
    );
}
