'use client'

import React from 'react'

export default function ContactModal() {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-xl w-[1036px] h-[484px] overflow-hidden shadow-lg flex flex-col lg:flex-row ">
        
        {/* LEFT IMAGE */}
        <div className="lg:w-1/2 w-full">
          <img
            src="/sec2_flowers.png" // rasmingizni shu yerga qo'ying
            alt="Interior"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="lg:w-1/2 w-full p-8 flex flex-col justify-center">
          <h2 className="font-bold text-[44px] leading-[110%] tracking-[0px] align-middle mb-4">
            Обратная связь
          </h2>
          <p className="text-gray-700 mb-6">
            Дизайн интерьера - это искусство и наука об улучшении внутреннего пространства зданий для достижения большей функциональности.
          </p>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Ваш email"
              className="border-b border-gray-400 focus:border-black outline-none py-[24px] px-1"
            />
            <input
              type="text"
              placeholder="Ваш email"
              className="border-b border-gray-400 focus:border-black outline-none py-[24px] px-1"
            />
            <button
              type="submit"
              className="mt-4 bg-black text-white py-3 rounded-md flex items-center justify-center hover:bg-gray-800 transition"
            >
              Отправить <span className="ml-2">→</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}