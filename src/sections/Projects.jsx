/* eslint-disable react/no-unescaped-entities */

import { motion } from "framer-motion";
import { EyeIcon, CodeBracketIcon } from "@heroicons/react/24/outline";

const PROJECTS = [
  {
    title: "E-Commerce Backend Application",
    tech: "Java, Spring Boot, MySQL, REST APIs, JWT",
    desc: "Developed a scalable backend for an e-commerce platform using Spring Boot and MySQL. Implemented RESTful APIs for products, orders, customers, and payments with JWT-based authentication and role-based access control. Designed optimized database schemas and followed SOLID principles and design patterns.",
    github: "https://github.com/naren28102/e-commerance-java-backend",
    live: null,
  },
];

function ProjectCard({ title, tech, desc, github, live }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100"
    >
      <div className="p-8 flex flex-col justify-between h-full">
        <div>
          <h3 className="text-3xl font-bold text-black mb-3">
            {title}
          </h3>

          <div className="flex flex-wrap gap-2 mb-4">
            {tech.split(", ").map((item, idx) => (
              <span
                key={idx}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">
            {desc}
          </p>
        </div>

        <div className="flex gap-4 flex-wrap">
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition text-sm font-medium"
            >
              <EyeIcon className="h-4 w-4" />
              Live Demo
            </a>
          )}

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-black px-5 py-2 rounded-lg hover:bg-black hover:text-white transition text-sm font-medium"
          >
            <CodeBracketIcon className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section className="bg-gray-50 py-24 px-8">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6">
            My Projects
          </h2>
          <p className="text-gray-600 text-lg max-w-4xl mx-auto">
            A selection of projects showcasing my experience in backend
            development, scalable architectures, and secure API design.
          </p>
        </motion.div>

        {/* PROJECT LIST */}
        <motion.div
          className="grid md:grid-cols-2 gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={idx} {...project} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
