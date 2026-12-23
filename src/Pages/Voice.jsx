import { useNavigate } from "react-router-dom";

const vowels = [
  { symbol: "[æ]", word: "cat", progress: "w-full bg-[#58cc02]" },
  { symbol: "[i:]", word: "see", progress: "w-[70%] bg-[#ffc800]" },
  { symbol: "[ɑ:]", word: "car", progress: "w-[85%] bg-[#58cc02]" },
  { symbol: "[ə]", word: "about", progress: "w-[35%] bg-[#1cb0f6]" },
];

const consonants = [
  { symbol: "[θ]", word: "think", progress: "w-[55%] bg-[#ff9600]" },
  { symbol: "[ð]", word: "this", progress: "w-[80%] bg-[#58cc02]" },
  { symbol: "[w]", word: "water", progress: "w-[70%] bg-[#ffc800]" },
  { symbol: "[ŋ]", word: "song", progress: "w-[35%] bg-[#1cb0f6]" },
];

export default function Voice() {
  const navigate = useNavigate();

  const speak = (word) => {
    const sound = new SpeechSynthesisUtterance(word);
    sound.lang = "en-US";
    window.speechSynthesis.speak(sound);
  };

  return (
    <div className="mx-auto flex max-w-[600px] flex-col gap-[28px] text-[#3c3c3c]">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-[24px] font-black">Звуки английского языка</h1>
        <p className="mt-[6px] max-w-[460px] text-[14px] font-bold text-[#777777]">
          Нажимайте на карточки, чтобы услышать произношение и закрепить сложные звуки.
        </p>

        <button
          onClick={() => navigate("/home/trenirovka")}
          className="mt-[18px] cursor-pointer rounded-[12px] border-b-[4px] border-[#005575] bg-[#0077a3] px-[24px] py-[12px] text-[13px] font-extrabold uppercase tracking-wider text-white transition-all hover:bg-[#0086b8] active:translate-y-[2px] active:border-b-[2px]"
        >
          ТРЕНИРОВАТЬ ЗВУКИ
        </button>
      </div>

      <div>
        <h2 className="mb-[14px] text-[18px] font-black">Гласные звуки</h2>
        <div className="grid grid-cols-2 gap-[14px] sm:grid-cols-4">
          {vowels.map((item) => (
            <button
              key={item.symbol}
              onClick={() => speak(item.word)}
              className="flex cursor-pointer flex-col items-center rounded-[16px] border-[2px] border-[#e5e5e5] border-b-[4px] bg-white p-[16px] transition-all hover:bg-[#f7f7f7] active:translate-y-[2px] active:border-b-[2px]"
            >
              <span className="text-[22px] font-black text-[#3c3c3c]">
                {item.symbol}
              </span>
              <span className="mt-[2px] text-[13px] font-bold text-[#777777]">
                {item.word}
              </span>
              <div className="mt-[12px] h-[6px] w-full overflow-hidden rounded-full bg-[#e5e5e5]">
                <div className={`h-full rounded-full ${item.progress}`} />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-[14px] text-[18px] font-black">Особые согласные</h2>
        <div className="grid grid-cols-2 gap-[14px] sm:grid-cols-4">
          {consonants.map((item) => (
            <button
              key={item.symbol}
              onClick={() => speak(item.word)}
              className="flex cursor-pointer flex-col items-center rounded-[16px] border-[2px] border-[#e5e5e5] border-b-[4px] bg-white p-[16px] transition-all hover:bg-[#f7f7f7] active:translate-y-[2px] active:border-b-[2px]"
            >
              <span className="text-[22px] font-black text-[#3c3c3c]">
                {item.symbol}
              </span>
              <span className="mt-[2px] text-[13px] font-bold text-[#777777]">
                {item.word}
              </span>
              <div className="mt-[12px] h-[6px] w-full overflow-hidden rounded-full bg-[#e5e5e5]">
                <div className={`h-full rounded-full ${item.progress}`} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
