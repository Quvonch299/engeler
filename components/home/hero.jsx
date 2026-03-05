import React from 'react'

export default function Hero() {
    return (
        <div className='relative z-2 max-w-7xl m-auto flex justify-between mt-[497px] pb-16'>
            <div className='w-[689px]'>
                <h1 className='font-black text-[64px] leading-[114%] tracking-normal text-[#FFF]'>Создание гармонии
                    с помощью дизайна
                </h1>
            </div>
            <div className='w-[485px]'>
                <p className='text-[20px] font-medium text-white '>Дизайн интерьера - это искусство и наука 
об улучшении внутреннего пространства зданий для достижения большей функциональности.</p>
<button>
    <h1 className='text-[14px] font-bold tracking-[0.05em] w-[244px] h-[50px] rounded-[8px] bg-[#FFFFFF] flex justify-center items-center gap-5 mt-8'>Обратная связь <img src="/link.png" alt=""/></h1>
</button>
            </div>
        </div>
    )
}
