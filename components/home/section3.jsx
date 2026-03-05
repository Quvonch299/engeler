'use client'

import { motion } from "framer-motion";

export default function Section3() {

  const items = [
    {
      title: "Высокое качество",
      text: "Изготовлен из высококачественных материалов"
    },
    {
      title: "Гарантийная защита",
      text: "Более 2 лет"
    },
    {
      title: "Бесплатная доставка",
      text: "Заказ на сумму более 150 долларов"
    },
    {
      title: "Поддержка 24/7",
      text: "Специальная поддержка"
    }
  ];

  return (
    <section className="bg-[#564F40] py-[80px] sm:py-[100px] lg:py-[124px] mt-[80px] lg:mt-[124px]">

      <div className="max-w-7xl mx-auto px-4">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[54px] items-center">

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src="/ChatGPT Image 2 окт. 2025 г., 18_27_01.png"
              alt=""
              className="w-full sm:w-[90%] rounded-lg"
            />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            {/* TITLE */}
            <div className="flex items-center justify-between mb-10 sm:mb-[60px]">

              <h2 className="text-white text-[28px] sm:text-[36px] lg:text-[43px] font-semibold">
                Пресса о нас
              </h2>

              <img
                src="/query.png"
                alt=""
                className="w-[40px] sm:w-[50px]"
              />

            </div>

            {/* ITEMS */}
            <div className="grid gap-6">

              {items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                >

                  <h3 className="text-white text-[20px] sm:text-[22px] lg:text-[24px] font-bold">
                    {item.title}
                  </h3>

                  <p className="text-white/40 text-[14px] sm:text-[16px]">
                    {item.text}
                  </p>

                </motion.div>
              ))}

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}