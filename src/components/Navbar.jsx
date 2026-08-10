import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-blue-600 border-b border-blue-700 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-bold text-white hover:text-blue-100 transition"
        >
          Geetanshu
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#home" className="text-white hover:text-blue-100 transition">
            Home
          </a>

          <a
            href="#skills"
            className="text-white hover:text-blue-100 transition"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="text-white hover:text-blue-100 transition"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="text-white hover:text-blue-100 transition"
          >
            Contact
          </a>
        </div>

        {/* Mobile Links */}
        <div className="flex md:hidden items-center gap-4 text-sm">
          <a
            href="#projects"
            className="text-white hover:text-blue-100 transition"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="text-white hover:text-blue-100 transition"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
