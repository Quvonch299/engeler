import Image from "next/image";

export default function Pagea() {
    return (
        <div className="bg-[#2C2926]">

            <div className=" max-w-7xl m-auto" >
                <section className="pt-[48px] md:pt-[124px] ">
                    <div className="container px-4">
                        <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-6 md:gap-9">

                            <div className="w-full md:w-1/2">
                                <h2 className="text-[28px] sm:text-[34px] md:text-[64px] text-white font-bold leading-tight">
                                    Создание гармонии с помощью дизайна
                                </h2>
                            </div>

                            <div className="w-full md:w-1/2 grid gap-4 md:gap-[34px]">
                                <p className="text-[16px] sm:text-[18px] md:text-[20px] text-white/90">
                                    Дизайн интерьера - это искусство и наука об улучшении внутреннего пространства
                                    для достижения большей функциональности.
                                </p>
                                <button className="bg-white p-3 rounded-[9px] w-full md:w-[224px] text-black font-medium">
                                    Обратная связь
                                </button>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SECTION 2 */}
                <section className="mt-6 md:mt-[54px]">
                    <div className="container px-4">
                        <Image
                            src="/hero_img.png"
                            alt="hero"
                            width={1200}
                            height={600}
                            className="w-full h-auto object-cover rounded-md"
                        />
                    </div>
                </section>

                {/* SECTION 3 */}
                <section className="mt-8 md:mt-[124px]">
                    <div className="container px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12">

                        <Image
                            src="/bed1.png"
                            alt="bed1"
                            width={600}
                            height={400}
                            className="w-full h-auto object-contain rounded-md"
                        />

                        <div>
                            <h2 className="text-[28px] sm:text-[36px] md:text-[54px] text-white leading-tight">
                                Акцент на ощущения и атмосферу
                            </h2>
                            <p className="mt-3 text-[14px] sm:text-[16px] md:text-[18px] text-white/40">
                                Роскошный интерьер – это не просто набор дорогих вещей. Это тщательно продуманное пространство...
                            </p>
                        </div>

                    </div>
                </section>

                {/* SECTION 4 */}
                <section className="mt-8 md:mt-[124px]">
                    <div className="container px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12">

                        <Image
                            src="/bed2.png"
                            alt="bed2"
                            width={600}
                            height={400}
                            className="w-full h-auto object-contain rounded-md"
                        />

                        <div>
                            <h2 className="text-[28px] sm:text-[36px] md:text-[54px] text-white leading-tight">
                                Акцент на процесс и результат
                            </h2>
                            <p className="mt-3 text-[14px] sm:text-[16px] md:text-[18px] text-white/40">
                                Наш подход к созданию роскошных интерьеров основан на глубоком понимании ваших потребностей...
                            </p>
                        </div>

                    </div>
                </section>

                {/* SECTION 5 */}
                <section className="mt-8 md:mt-[124px]">
                    <div className="container px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12">

                        <Image
                            src="/bed3.png"
                            alt="bed3"
                            width={600}
                            height={400}
                            className="w-full h-auto object-contain rounded-md"
                        />

                        <div className="grid gap-6">
                            <div>
                                <h2 className="text-[28px] sm:text-[36px] md:text-[54px] text-white leading-tight">
                                    Искусство жить красиво
                                </h2>
                                <p className="mt-2 text-[14px] sm:text-[16px] md:text-[18px] text-white/40">
                                    Создание роскошного интерьера – это возможность воплотить в жизнь...
                                </p>
                            </div>

                            <button className="border p-2 rounded-[5px] border-white bg-white text-black w-full md:w-[244px]">
                                Личный кабинет
                            </button>
                        </div>

                    </div>
                </section>

                {/* SECTION 6 */}
            </div>
                <section className="mt-8 bg-[#564F40] py-8 md:py-12">
                    <div className="container px-4 grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-[30px] text-center">

                        <div className="text-white flex flex-col items-center">
                            <Image src="/kubok.png" alt="" width={64} height={64} />
                            <h2 className="text-[20px] md:text-[30px]">Полный цикл работ</h2>
                            <p className="text-[14px] text-white/40">
                                От эскиза до готового интерьера — под ключ
                            </p>
                        </div>

                        <div className="text-white flex flex-col items-center">
                            <Image src="/galichka.png" alt="" width={64} height={64} />
                            <h2 className="text-[20px] md:text-[30px]">3D-визуализация</h2>
                            <p className="text-[14px] text-white/40">
                                Увидите свой будущий интерьер еще до начала ремонта
                            </p>
                        </div>

                        <div className="text-white flex flex-col items-center">
                            <Image src="/operator.png" alt="" width={64} height={64} />
                            <h2 className="text-[20px] md:text-[30px]">Индивидуальный подход</h2>
                            <p className="text-[14px] text-white/40">
                                Интерьер, который отражает именно ваш характер
                            </p>
                        </div>

                        <div className="text-white flex flex-col items-center">
                            <Image src="/shipping.png" alt="" width={64} height={64} />
                            <h2 className="text-[20px] md:text-[30px]">Контроль качества</h2>
                            <p className="text-[14px] text-white/40">
                                Гарантия, что проект будет реализован точно по плану
                            </p>
                        </div>

                    </div>
                </section>
        </div>
    );
}