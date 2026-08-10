import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 py-8 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-4">
          <a
            href="https://github.com/GeetanshuPatil"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 hover:text-blue-400 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/geetanshu-patil-923637375/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 hover:text-blue-400 transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:geetanshupatil2004@gmail.com"
            className="text-gray-300 hover:text-blue-400 transition"
          >
            Email
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Geetanshu. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
