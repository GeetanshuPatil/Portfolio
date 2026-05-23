import React from "react";
import heroImg from "../assets/dmitry-khotsinskiy-PA-7YM3a-Kc-unsplash.jpg";
import myPhoto from "../assets/linkdin.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-white px-4 overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImg})`,
        }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Text Section */}
        <div className="text-center md:text-left">
          <p className="text-blue-400 font-medium mb-3">
            Aspiring Java Developer | React Developer
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Hi, I'm <span className="text-blue-400">Geetanshu</span>
            <span className="inline-flex ml-3 relative align-middle">
              <span className="absolute inline-flex h-4 w-4 rounded-full bg-blue-400 opacity-75 animate-ping"></span>
              <span className="relative inline-flex h-4 w-4 rounded-full bg-blue-500"></span>
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl mb-6 text-gray-300 leading-relaxed">
            I build fast, responsive, and user-friendly web applications using
            React, JavaScript, and Spring Boot.
          </p>

          <p className="text-sm sm:text-base text-gray-400 mb-8 max-w-xl mx-auto md:mx-0">
            Passionate about creating clean UI, solving real-world problems, and
            continuously improving as a full-stack developer.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-4">
            <a
              href="#projects"
              className="w-full sm:w-auto bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600 transition text-center font-medium"
            >
              View Projects
            </a>

            <a
              href="/Resume.pdf"
              download
              className="w-full sm:w-auto border border-white/40 px-6 py-3 rounded-lg hover:bg-white hover:text-black transition text-center font-medium"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-30 rounded-full"></div>

            <img
              src={myPhoto}
              alt="Geetanshu Patil"
              className="relative w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-full border-4 border-blue-500 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
