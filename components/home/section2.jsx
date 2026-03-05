'use client'

import { motion } from "framer-motion";

export default function Section2() {

  const cards = [
    { img: "/sec3 copy.png" },
    { img: "/sec4.png" },
    { img: "/sec5.png" },
  ];

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative group overflow-hidden rounded-xl cursor-pointer"
          >

            {/* Image */}
            <motion.img
              src={card.img}
              alt="Проект"
              className="w-full h-[280px] sm:h-[350px] lg:h-[450px] object-cover"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.4 }}
            />

            {/* Hover Content */}
            <div className="absolute bottom-0 left-0 right-0 bg-[#5C5247] text-white p-4 sm:p-6 translate-y-full group-hover:translate-y-0 transition-all duration-500">

              <h3 className="text-[18px] sm:text-xl font-semibold mb-2">
                Проект
              </h3>

              <p className="text-[13px] sm:text-sm mb-4">
                Процесс начинается с создания вдохновенного интерьера
              </p>

              <div className="flex justify-center sm:justify-end">
                <img
                  src="/heder_input_img.png"
                  alt="arrow"
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
              </div>

            </div>

          </motion.div>
        ))}

      </div>

    </div>
  );
}