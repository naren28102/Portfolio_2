/* eslint-disable react/no-unescaped-entities */

import { Typography } from "@material-tailwind/react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <header className="bg-white min-h-screen relative pt-[100px]">
      <div className="container mx-auto flex pl-8 lg:pl-16 min-h-[90vh] items-center justify-between px-12">

        {/* LEFT CONTENT */}
        <div className="flex-[9] pr-3 lg:pr-16">

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h1"
              className="font-sora mb-6 lg:text-6xl text-4xl !leading-tight"
            >
              Hi, I'm Narendran
            </Typography>
          </motion.div>

          {/* Role Animation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h2"
              className="font-sora mb-8 lg:text-3xl text-xl !leading-relaxed"
            >
              <TypeAnimation
                sequence={[
                  "Software Developer", 2000,
                  "Backend Developer", 2000,
                  "Tech Explorer", 2000,
                  "Frontend Developer", 2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </Typography>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="lead"
              className="font-sora mb-10 text-gray-700 max-w-2xl lg:text-xl text-lg"
            >
              Crafting thoughtful systems and experiences, rooted in curiosity,
              clarity, and a deep desire to make things work beautifully.
            </Typography>
          </motion.div>

          {/* BUTTONS */}
          <motion.div
            className="flex flex-wrap gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            {/* GitHub */}
            <motion.a
              href="https://github.com/naren28102"
              target="_blank"
              rel="noreferrer"
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.08, backgroundColor: "#000", color: "#fff" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border border-black/20 rounded-xl font-medium"
            >
              GitHub
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              href="https://www.linkedin.com/in/narendran597/"
              target="_blank"
              rel="noreferrer"
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.08, backgroundColor: "#0077b5", color: "#fff" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border border-[#0077b5]/30 rounded-xl text-[#0077b5]"
            >
              LinkedIn
            </motion.a>

            {/* Resume */}
            <motion.a
              href="https://drive.google.com/file/d/1swj4BB1YDiAcwfkwbDFYTfHc0flHiH-p/view"
              target="_blank"
              rel="noreferrer"
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.08, backgroundColor: "#059669", color: "#fff" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border border-emerald-600/30 rounded-xl text-emerald-600"
            >
              Resume
            </motion.a>

            {/* Email */}
            <motion.a
              href="mailto:nareshnarendran597@gmail.com"
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.08, backgroundColor: "#dc2626", color: "#fff" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border border-red-600/30 rounded-xl text-red-600"
            >
              Email
            </motion.a>
          </motion.div>
        </div>

<div className="hidden lg:flex justify-center items-center">
  <motion.img
    src="/profile.svg"
    alt="Profile Illustration"
    className="w-[420px] h-[420px] object-contain"
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay: 0.3 }}
    viewport={{ once: true }}
  />
</div>
            


      </div>
    </header>
  );
}

export default Hero;
