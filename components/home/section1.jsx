import React from 'react'

export default function Section1() {
    return (
        <div>
            <section
                className="sec_3 mt-[124px] bg-[#564F40] h-[274px] flex justify-center items-center max-sm:h-auto max-sm:py-10 max-sm:px-4">
                <div className="sec_contan3 grid grid-cols-4 gap-[30px] max-sm:grid-cols-2 max-sm:gap-[20px] max-sm:w-full">
                    <div className="item text-white flex flex-col justify-center items-center text-center max-sm:gap-2">
                        <img src=" /kubok.png" alt="" className="w-[60px] max-sm:w-[40px]" />
                        <h2 className="text-[30px] max-sm:text-[20px] font-semibold">Полный цикл работ</h2>
                        <p className="text-[16px] text-white/40 max-sm:text-[13px] leading-snug">
                            От эскиза до готового интерьера<br />
                            — под ключ
                        </p>
                    </div>

                    <div className="item text-white flex flex-col justify-center items-center text-center max-sm:gap-2">
                        <img src=" /galichka.png" alt="" className="w-[60px] max-sm:w-[40px]" />
                        <h2 className="text-[30px] max-sm:text-[20px] font-semibold">3D-визуализация</h2>
                        <p className="text-[16px] text-white/40 max-sm:text-[13px] leading-snug">
                            Увидите свой будущий интерьер <br /> еще до начала ремонта
                        </p>
                    </div>

                    <div className="item text-white flex flex-col justify-center items-center text-center max-sm:gap-2">
                        <img src=" /operator.png" alt="" className="w-[60px] max-sm:w-[40px]" />
                        <h2 className="text-[30px] max-sm:text-[20px] font-semibold">Индивидуальный подход</h2>
                        <p className="text-[16px] text-white/40 max-sm:text-[13px] leading-snug">
                            Интерьер, который отражает<br /> именно ваш характер
                        </p>
                    </div>

                    <div className="item text-white flex flex-col justify-center items-center text-center max-sm:gap-2">
                        <img src=" /shipping.png" alt="" className="w-[60px] max-sm:w-[40px]" />
                        <h2 className="text-[30px] max-sm:text-[20px] font-semibold">Контроль качества</h2>
                        <p className="text-[16px] text-white/40 max-sm:text-[13px] leading-snug">
                            Гарантия, что проект будет<br /> реализован точно по плану
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}
