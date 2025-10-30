"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BiLogoGithub, BiLogoLinkedin, BiLogoYoutube } from "react-icons/bi";
import profileImg from "../../public/main.png"; // ✅ store image in /public

const About = () => {
  return (
    <div
      id="about"
      className="mx-auto max-w-6xl w-full min-h-screen p-4 md:p-8 lg:p-28 flex items-center justify-center"
    >
      <motion.div
        className="flex flex-col-reverse items-center justify-center md:flex-row gap-8 md:gap-16 lg:gap-24"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center md:items-start justify-center gap-3"
        >
          <span className="px-2 py-1 bg-gradient-to-r from-blue-500 via-sky-400 to-blue-300 rounded-full text-xs md:text-sm animate-pulse">
            Open For Hire
          </span>

          <h1 className="text-3xl md:text-4xl lg:text-6xl font-semibold text-center md:text-left text-white">
            About William
          </h1>

          <h3 className="text-xl md:text-2xl lg:text-3xl font-light text-center md:text-left text-white">
            Web Developer
          </h3>

          <p className="text-sm text-stone-200 text-center md:text-left text-pretty">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores
            illum earum aut ad, aliquam possimus dolore velit ipsa! Voluptates
            velit voluptatem obcaecati facere consequatur laudantium esse dolore
            nihil nobis voluptas?
          </p>

          {/* Social Icons */}
          <div className="flex gap-5 mt-3">
            <a
              href="https://github.com/wrobersone"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BiLogoGithub className="text-2xl md:text-3xl text-white cursor-pointer hover:scale-110 hover:text-green-500 hover:rotate-12 transition-all duration-300 ease-in-out" />
            </a>
            <a
              href="https://linkedin.com/in/wrobersone"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BiLogoLinkedin className="text-2xl md:text-3xl text-white cursor-pointer hover:scale-110 hover:text-blue-500 hover:rotate-12 transition-all duration-300 ease-in-out" />
            </a>
            <a
              href="https://youtube.com/wrobersone"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BiLogoYoutube className="text-2xl md:text-3xl text-white cursor-pointer hover:scale-110 hover:text-red-500 hover:rotate-12 transition-all duration-300 ease-in-out" />
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <Image
          src={profileImg}
          alt="Profile picture"
          width={400}
          height={400}
          className="w-[300px] md:w-[400px] rounded-full hover:shadow-2xl hover:shadow-blue-800 hover:scale-105 transition-all duration-500 object-cover"
          priority
        />
      </motion.div>
    </div>
  );
};

export default About;
