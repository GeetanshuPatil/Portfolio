import React from "react";
import heroImg from "../assets/dmitry-khotsinskiy-PA-7YM3a-Kc-unsplash.jpg";
import myPhoto from "../assets/linkdin.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-start md:items-center justify-center text-white px-4 pt-16 pb-6 md:py-0 overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImg})`,
        }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl w-full md:grid md:grid-cols-2 md:gap-12 md:items-center">
        {/* Left Text Section */}
        <div className="min-h-[calc(100svh-5.5rem)] md:min-h-0 flex flex-col justify-center gap-5 md:block text-center md:text-left">
          {/* Badge */}
          <p className="inline-block mx-auto md:mx-0 text-blue-400 text-xs sm:text-sm md:text-base font-medium bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full md:mb-5">
            Aspiring Java Developer | React Developer
          </p>

          {/* Mobile Image - only visible on mobile */}
          <div className="flex justify-center md:hidden">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 rounded-full"></div>

              <img
                src={myPhoto}
                alt="Geetanshu Patil"
                className="relative w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-full border-4 border-blue-500 shadow-2xl"
              />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight md:mb-5">
            Hi, I'm <span className="text-blue-400">Geetanshu</span>
          </h1>

          {/* Main Description */}
          <p className="text-sm sm:text-base md:text-xl text-gray-300 leading-relaxed max-w-xl mx-auto md:mx-0 md:mb-5">
            I build fast, responsive, and user-friendly web applications using
            React, JavaScript, and Spring Boot.
          </p>

          {/* Sub Description */}
          <p className="text-xs sm:text-sm md:text-base text-gray-400 leading-relaxed max-w-xl mx-auto md:mx-0 md:mb-8">
            Passionate about creating clean UI, solving real-world problems, and
            continuously improving as a full-stack developer.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4">
            <a
              href="#projects"
              className="w-fit min-w-[150px] bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600 transition text-center font-medium shadow-lg shadow-blue-500/20"
            >
              View Projects
            </a>

            <a
              href="/Resume.pdf"
              download
              className="w-fit min-w-[170px] border border-white/40 px-6 py-3 rounded-lg hover:bg-white hover:text-black transition text-center font-medium"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Desktop Image - only visible on desktop */}
        <div className="hidden md:flex justify-end">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-25 rounded-full"></div>

            <img
              src={myPhoto}
              alt="Geetanshu Patil"
              className="relative w-80 h-80 object-cover rounded-full border-4 border-blue-500 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;