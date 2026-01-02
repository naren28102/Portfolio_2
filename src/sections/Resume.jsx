/* eslint-disable react/no-unescaped-entities */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const educationData = [
  {
    title: "B.Tech in Information Technology",
    institution: "DMI College Of Engineering",
    date: "2021 - 2025",
  },
  {
    title: "HSC",
    institution: "Sri Annai Vidhyasharam Matric Higher Secondary School",
    date: "2019 - 2021",
  },
  {
    title: "SSLC",
    institution: "Sri Annai Vidhyasharam Higher Secondary School",
    date: "2018 - 2019",
  },
];

const experienceData = [
  {
    title: "Python Programming Intern",
    institution: "Retech Technology",
    date: "March 2024",
  },
];

export default function Resume() {
  const [tab, setTab] = useState("experience");
  const data = tab === "experience" ? experienceData : educationData;

  return (
    <section className="bg-gray-100 py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <motion.h2
          className="text-center text-4xl md:text-5xl font-bold mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Qualification
        </motion.h2>

        {/* TABS */}
        <div className="flex justify-center gap-10 mb-20">
          {["experience", "education"].map((key) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`text-xl font-semibold border-b-2 pb-1 transition-all ${
                tab === key
                  ? "text-black border-black"
                  : "text-gray-500 border-transparent"
              }`}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>

        {/* MOBILE TIMELINE */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            {data.map((item, idx) => (
              <motion.div
                key={`${tab}-${idx}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="mb-16 relative pl-8"
              >
                <div className="absolute left-0 top-2 w-5 h-5 bg-black rounded-full border-4 border-white shadow" />
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="text-gray-700 font-medium">{item.institution}</p>
                <p className="text-sm text-gray-500">{item.date}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* DESKTOP TIMELINE */}
        <div className="hidden md:block relative">

          {/* CENTER LINE */}
          <motion.div
            key={tab}
            className="absolute left-1/2 top-0 w-1 bg-black -translate-x-1/2 rounded"
            initial={{ height: 0 }}
            animate={{ height: `${data.length * 160}px` }}
            transition={{ duration: 0.8 }}
          />

          <div className="grid grid-cols-2 gap-12">

            {/* LEFT */}
            <div className="flex flex-col items-end pr-10">
              <AnimatePresence mode="wait">
                {tab === "experience" &&
                  experienceData.map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="mb-16 relative text-right max-w-lg"
                    >
                      <div className="absolute right-[-30px] top-2 w-5 h-5 bg-black rounded-full border-4 border-white shadow" />
                      <h3 className="text-2xl font-bold">{item.title}</h3>
                      <p className="text-gray-700 font-medium">
                        {item.institution}
                      </p>
                      <p className="text-sm text-gray-500">{item.date}</p>
                    </motion.div>
                  ))}
              </AnimatePresence>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col items-start pl-10">
              <AnimatePresence mode="wait">
                {tab === "education" &&
                  educationData.map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="mb-16 relative max-w-lg"
                    >
                      <div className="absolute left-[-30px] top-2 w-5 h-5 bg-black rounded-full border-4 border-white shadow" />
                      <h3 className="text-2xl font-bold">{item.title}</h3>
                      <p className="text-gray-700 font-medium">
                        {item.institution}
                      </p>
                      <p className="text-sm text-gray-500">{item.date}</p>
                    </motion.div>
                  ))}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
