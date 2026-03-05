'use client'

import React from 'react'

export default function Footer() {
    return (
        <div className='bg-[#2C2926] pt-[124px]'>

            <footer className="footer  border-t-2 border-white/20 pt-9 pb-10 max-w-7xl m-auto">
                <div className="container">
                    <div className="f_contant">
                        <div className="itemas text-white grid grid-cols-3 pb-[54px] gap-[50px] max-sm:grid-cols-1 max-sm:gap-[40px] max-sm:text-center">

                            <div>
                                <img src="./imgs/foote logo.png" alt="" className="mx-auto max-sm:w-[120px]" />
                                <p className="text-white/55 pt-10 max-sm:pt-5 text-[16px]">
                                    Проектирование интерьеров,<br />
                                    которые оставляют неизгладимое<br /> впечатление
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-[74px] max-sm:grid-cols-1 max-sm:gap-[30px] max-sm:justify-items-center">

                                <div className="flex gap-[34px] flex-col max-sm:items-center">
                                    <h2 className="text-[22px] font-bold">Навигация</h2>
                                    <a href="#" className="hover:text-white/50 duration-300">Главная</a>
                                    <a href="#" className="hover:text-white/50 duration-300">Проекты</a>
                                    <a href="#" className="hover:text-white/50 duration-300">Архитекторы</a>
                                    <a href="#" className="hover:text-white/50 duration-300">Рабочие процессы</a>
                                    <a href="#" className="hover:text-white/50 duration-300">Пресса о нас</a>
                                    <a href="#" className="hover:text-white/50 duration-300">Контакты</a>
                                </div>

                                <div className="flex flex-col gap-[34px] max-sm:items-center">
                                    <h2 className="text-[22px] font-bold">Помощь</h2>
                                    <a href="#" className="hover:text-white/50 duration-300">Способы оплаты</a>
                                    <a href="#" className="hover:text-white/50 duration-300">Политика конфиденциальности</a>
                                </div>
                            </div>

                            <div className="flex flex-col gap-[36px] max-sm:items-center">
                                <div>
                                    <h2 className="text-[29px] text-white/50">Рассылка</h2>
                                </div>
                                <form className="flex items-center gap-3 max-sm:flex-col max-sm:gap-4">
                                    <input
                                        className="outline-none border-b bg-transparent text-white placeholder-white/40 focus:border-white transition-all duration-300 max-sm:w-[90%]"
                                        type="email" placeholder="Ваш email"
                                    />
                                    <button
                                        className="bg-white text-black p-3 rounded-[14px] hover:bg-[#C4B89C] transition-all duration-300 max-sm:w-[90%]"
                                    >
                                        Подписаться
                                    </button>
                                </form>
                            </div>

                        </div>

                        <div className="text-white flex justify-between border-t pt-[34px] text-[14px] max-sm:flex-col max-sm:items-center max-sm:gap-[15px] max-sm:text-center">
                            <h2>© 2025 Все права защищены. Engler House</h2>
                            <h2>Правила и условия | Политика конфиденциальности</h2>
                        </div>

                    </div>
                </div>
            </footer>
        </div>
    )
}