import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed w-full bg-black text-white flex justify-between items-center px-4 sm:px-6 py-4 z-50">
      <a href="#home" className="text-lg sm:text-xl font-bold">
        MyPortfolio
      </a>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-6">
        <a href="#home" className="hover:text-blue-400 transition">
          Home
        </a>
        <a href="#skills" className="hover:text-blue-400 transition">
          Skills
        </a>
        <a href="#projects" className="hover:text-blue-400 transition">
          Projects
        </a>
        <a href="#contact" className="hover:text-blue-400 transition">
          Contact
        </a>
      </div>

      {/* Mobile Links */}
      <div className="flex md:hidden items-center gap-4 text-sm">
        <a href="#projects" className="hover:text-blue-400 transition">
          Projects
        </a>
        <a href="#contact" className="hover:text-blue-400 transition">
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;