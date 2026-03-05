import React from 'react'

export default function Section4() {
    return (

        <div className="max-w-7xl m-auto">
            <div
                className="sec_contan1 grid grid-cols-2 pt-[128px] gap-[80px] justify-center items-center mb-[98px] max-sm:grid-cols-1 max-sm:pt-[60px] max-sm:gap-[30px] max-sm:text-center">
                <h2 className="text-white text-[56px] max-sm:text-[32px]">Наши архитекторы</h2>
                <p
                    className="text-white text-[20px] flex gap-[40px] hover:text-white/35 duration-500 hover:scale-90 max-sm:text-[16px] max-sm:justify-center max-sm:flex-col max-sm:items-center">
                    Проектирование интерьеров, которые оставляют неизгладимое впечатление
                    <img className="text-white max-sm:mt-[10px] max-sm:w-[50px]"
                        src="/sec_copy.png" alt="" />
                </p>
            </div>

            <div
                className="sec_contan6 grid grid-cols-4 gap-[44px] max-sm:grid-cols-1 max-sm:gap-[30px] max-sm:justify-items-center">
                <div
                    className="item w-[324px] bg-white rounded-[8px] hover:translate-y-[-50px] duration-700 hover:bg-[#564F40] hover:text-white max-sm:w-[90%]">
                    <img className="w-full" src="/sec4.png" alt="" />
                    <div className="p-[15px]">
                        <h2 className="text-[24px] font-bold max-sm:text-[20px]">Архитектор 1</h2>
                        <p className="text-[16px] max-sm:text-[14px]">Процесс начинается с создания вдохновенного
                            интерьера</p>
                    </div>
                </div>

                <div
                    className="item w-[324px] bg-white rounded-[8px] hover:translate-y-[-50px] duration-700 hover:bg-[#564F40] hover:text-white max-sm:w-[90%]">
                    <img className="w-full" src="/sec5.png" alt="" />
                    <div className="p-[15px]">
                        <h2 className="text-[24px] font-bold max-sm:text-[20px]">Архитектор 2</h2>
                        <p className="text-[16px] max-sm:text-[14px]">Процесс начинается с создания вдохновенного
                            интерьера</p>
                    </div>
                </div>

                <div
                    className="item w-[324px] bg-white rounded-[8px] hover:translate-y-[-50px] duration-700 hover:bg-[#564F40] hover:text-white max-sm:w-[90%]">
                    <img className="w-full" src="/sec4.png" alt="" />
                    <div className="p-[15px]">
                        <h2 className="text-[24px] font-bold max-sm:text-[20px]">Архитектор 3</h2>
                        <p className="text-[16px] max-sm:text-[14px]">Процесс начинается с создания вдохновенного
                            интерьера</p>
                    </div>
                </div>

                <div
                    className="item w-[324px] bg-white rounded-[8px] hover:translate-y-[-50px] duration-700 hover:bg-[#564F40] hover:text-white max-sm:w-[90%]">
                    <img className="w-full" src="/sec4.png" alt="" />
                    <div className="p-[15px]">
                        <h2 className="text-[24px] font-bold max-sm:text-[20px]">Архитектор 4</h2>
                        <p className="text-[16px] max-sm:text-[14px]">Процесс начинается с создания вдохновенного
                            интерьера</p>
                    </div>
                </div>
            </div>
        </div>

    )
}
