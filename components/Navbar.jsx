'use client'

import Link from "next/link";
import { motion } from "framer-motion";
import ContactModal from "./home/modal";
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const navItem = {
        rest: { scale: 1 },
        hover: { scale: 1.08 }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <nav className="pt-[25px]">
                <div className="flex justify-between items-center bg-slate-200 p-[19px] rounded-[8px] opacity-90">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                    >
                        <img src="/header_logo.png" alt="logo" className="w-[140px]" />
                    </motion.div>
                    <div className="flex gap-[40px] items-center text-black">

                        {[
                            { name: "Главная", link: "/glavny" },
                            { name: "Проекты", link: "/projects" },
                            { name: "Архитекторы", link: "/architects" },
                            { name: "Рабочие процессы", link: "/process" },
                            { name: "Пресса о нас", link: "/press" },
                            { name: "Контакты", link: "/contacts" },
                        ].map((item) => (
                            <motion.div
                                key={item.name}
                                variants={navItem}
                                initial="rest"
                                whileHover="hover"
                                animate="rest"
                                transition={{ duration: 0.2 }}
                            >
                                <Link
                                    href={item.link}
                                    className="font-medium hover:font-bold transition"
                                >
                                    {item.name}
                                </Link>
                            </motion.div>
                        ))}

                    </div>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <button onClick={() => setOpen(true)} className="border border-black px-4 py-2 rounded-md hover:bg-black hover:text-white transition">
                            Личный кабинет
                        </button>
                    </motion.div>

                </div>
            </nav>
            {

                open && <ContactModal />
            }
        </div>
    );
}