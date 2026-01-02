import { motion } from "framer-motion";
import {
  FaPython,
  FaJava,
  FaJs,
  FaReact,
  FaAws,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiFastapi,
  SiNextdotjs,
  SiPostgresql,
  SiMongodb,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

const TECH_STACK = [
  { name: "Python", icon: <FaPython className="text-blue-500" /> },
  { name: "Java", icon: <FaJava className="text-red-500" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { name: "FastAPI", icon: <SiFastapi className="text-teal-500" /> },
  { name: "RESTful APIs", icon: <TbApi className="text-purple-500" /> },
  { name: "WebSocket", icon: <span className="text-blue-500 font-bold">WS</span> },
  { name: "React", icon: <FaReact className="text-blue-400" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-black" /> },
  { name: "AWS (EC2, S3)", icon: <FaAws className="text-orange-400" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-600" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
  { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
  { name: "GitHub", icon: <FaGithub className="text-gray-800" /> },
  { name: "GitHub Actions", icon: <FaGithub className="text-gray-600" /> },
];

export default function TechStack() {
  return (
    <section className="min-h-screen flex items-center py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Backend Tech Stack
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Technologies and tools I use to build robust, scalable backend systems
          </p>
        </motion.div>

        {/* TECH PILLS */}
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.05,
                delayChildren: 0.2,
              },
            },
          }}
        >
          {TECH_STACK.map((tech, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    type: "spring",
                    stiffness: 120,
                    damping: 14,
                  },
                },
              }}
              whileHover={{
                y: -4,
                scale: 1.05,
                boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
              }}
              className="flex items-center gap-3 px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium text-gray-800 cursor-default hover:bg-white transition-all"
            >
              <span className="text-xl">{tech.icon}</span>
              {tech.name}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
