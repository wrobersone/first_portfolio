"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { projectData } from "../utils/data";

const Projects = () => {
  return (
    <div
      id="projects"
      className="flex flex-col items-center justify-center mx-auto max-w-6xl p-4 sm:p-10 text-white gap-10"
    >
      {/* Section Title */}
      <motion.h1
        className="text-4xl sm:text-6xl font-semibold"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        My Projects
      </motion.h1>

      {/* Projects Grid */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
      >
        {projectData.map((project) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-800"
          >
            {/* Project Image */}
            <div className="relative w-full h-60">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>

            {/* Project Info */}
            <div className="flex flex-col flex-grow gap-3 bg-gray-900 p-5 transition-colors duration-300 hover:bg-gray-800">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-sm text-slate-400">{project.description}</p>
              <div className="flex gap-2 flex-wrap mt-auto">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-indigo-900 rounded-xl text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </motion.div>
    </div>
  );
};

export default Projects;
