import { useState } from "react";
import { FaGem, FaHeart, FaSnowflake, FaBolt } from "react-icons/fa6";

export default function Shop() {
    const [gems, setGems] = useState(1420);
    const [hearts, setHearts] = useState(5);

    const buyItem = (price, type) => {
        if (gems < price) {
            return alert("Недостаточно алмазов!");
        }

        setGems(gems - price);

        if (type === "heart") {
            setHearts(5);
        }

        alert("Покупка успешно совершена!");
    };

    return (
        <div className="mx-auto flex max-w-[600px] flex-col gap-[24px] text-[#3c3c3c]">
            <div className="flex items-center justify-between border-b-[2px] border-[#e5e5e5] pb-[18px]">
                <div>
                    <h1 className="text-[24px] font-black">Магазин</h1>
                    <p className="mt-[4px] text-[14px] font-bold text-[#777777]">
                        Обменивайте алмазы на полезные бонусы для учёбы.
                    </p>
                </div>

                <div className="flex items-center gap-[8px] rounded-[12px] border-[2px] border-[#e5e5e5] px-[14px] py-[8px] font-black text-[#1cb0f6]">
                    <FaGem className="text-[18px]" />
                    <span>{gems}</span>
                </div>
            </div>

            <div>
                <h2 className="mb-[12px] text-[18px] font-black">Жизни и защита</h2>

                <div className="flex flex-col rounded-[16px] border-[2px] border-[#e5e5e5]">
                    <div className="flex items-center justify-between border-b-[2px] border-[#e5e5e5] p-[18px]">
                        <div className="flex items-center gap-[16px]">
                            <FaHeart className="text-[32px] text-[#ff4b4b]" />
                            <div>
                                <h3 className="text-[15px] font-extrabold">Восстановить жизни</h3>
                                <p className="text-[13px] font-semibold text-[#777777]">
                                    {hearts === 5
                                        ? "У вас уже полный запас из 5 сердец."
                                        : `У вас сейчас ${hearts} из 5 сердец.`}
                                </p>
                            </div>
                        </div>

                        {hearts === 5 ? (
                            <span className="rounded-[12px] border-[2px] border-[#e5e5e5] bg-[#f7f7f7] px-[16px] py-[8px] text-[12px] font-extrabold uppercase text-[#afafaf]">
                                ПОЛНЫЙ
                            </span>
                        ) : (
                            <button
                                onClick={() => buyItem(350, "heart")}
                                className="flex cursor-pointer items-center gap-[6px] rounded-[12px] border-b-[4px] border-[#1899d6] bg-[#1cb0f6] px-[14px] py-[8px] text-[13px] font-extrabold text-white active:translate-y-[2px] active:border-b-[2px]"
                            >
                                <FaGem /> 350
                            </button>
                        )}
                    </div>

                    <div className="flex items-center justify-between p-[18px]">
                        <div className="flex items-center gap-[16px]">
                            <FaSnowflake className="text-[32px] text-[#1cb0f6]" />
                            <div>
                                <h3 className="text-[15px] font-extrabold">Заморозка серии</h3>
                                <p className="text-[13px] font-semibold text-[#777777]">
                                    Сохранит вашу серию, если пропустите 1 день.
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => buyItem(200, "freeze")}
                            className="flex cursor-pointer items-center gap-[6px] rounded-[12px] border-b-[4px] border-[#005575] bg-[#0077a3] px-[14px] py-[8px] text-[13px] font-extrabold text-white active:translate-y-[2px] active:border-b-[2px]"
                        >
                            <FaGem /> 200
                        </button>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="mb-[12px] text-[18px] font-black">Усиления</h2>

                <div className="flex items-center justify-between rounded-[16px] border-[2px] border-[#e5e5e5] p-[18px]">
                    <div className="flex items-center gap-[16px]">
                        <FaBolt className="text-[32px] text-[#ffc800]" />
                        <div>
                            <h3 className="text-[15px] font-extrabold">Двойной опыт (15 мин)</h3>
                            <p className="text-[13px] font-semibold text-[#777777]">
                                Получайте x2 XP за каждый завершённый урок.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => buyItem(150, "xp")}
                        className="flex cursor-pointer items-center gap-[6px] rounded-[12px] border-b-[4px] border-[#1e4d00] bg-[#2b6c00] px-[14px] py-[8px] text-[13px] font-extrabold text-white active:translate-y-[2px] active:border-b-[2px]"
                    >
                        <FaGem /> 150
                    </button>
                </div>
            </div>
        </div>
    );
}
