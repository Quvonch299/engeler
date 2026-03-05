import React from 'react'

export default function Cardhover() {
    return (
        <div className='group w-[324px] hover:bg-[#564F40] bg-white rounded-[7px] hover:-translate-y-15 duration-500 '>
            <img className='w-full' src="/sec4.png" alt="" />
            <div className='p-[24px] '>
                <h1 className=' group-hover:text-[#FFFFFF] text-[24px] font-bold mb-4'>Дизайн развитие</h1>
                <p className=' group-hover:text-[#FFFFFF]'>Процесс начинается
                    с предварительной консультации, на которой встречается представитель Engler House</p>
            </div>
        </div>)
}
