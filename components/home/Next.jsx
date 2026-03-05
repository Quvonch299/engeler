import React from 'react'

export default function Next() {
    return (
        <div className="max-w-7xl m-auto mt-[124px]">
            <div
                className="flex justify-between items-center">
                <h2 className="text-white text-[56px] max-sm:text-[30px]">Украсьте свой интерьер</h2>
                <p
                    className="cursor-pointer text-white w-[485px] text-[20px] max-sm:text-[16px] flex gap-[40px] hover:text-white/35 duration-500 hover:scale-90 ">
                    Проектирование
                    интерьеров,
                    которые оставляют
                    неизгладимое
                    впечатление
                    <img className="max-sm:h-[50px]" src="./section.png" alt="" />
                </p>
            </div>
        </div>
    )
}
