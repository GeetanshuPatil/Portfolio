import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";
import myPhoto from "../assets/profile.webp";

const socials = [
  { href: "https://github.com/GeetanshuPatil", label: "GitHub", icon: <FaGithub /> },
  { href: "https://www.linkedin.com/in/geetanshu-patil-923637375/", label: "LinkedIn", icon: <FaLinkedin /> },
  { href: "mailto:geetanshupatil2004@gmail.com", label: "Email", icon: <FaEnvelope /> },
];

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center px-5 pt-28 pb-16 overflow-hidden">
    <div aria-hidden className="absolute -top-32 right-0 size-[34rem] rounded-full bg-accent/15 blur-[120px]" />
    <div aria-hidden className="absolute bottom-0 -left-24 size-96 rounded-full bg-mint/10 blur-[120px]" />

    <div className="relative max-w-5xl mx-auto w-full grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
      <div>
        <p style={{ "--i": 0 }} className="rise inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-sm text-muted">
          <span className="size-2 rounded-full bg-mint" /> Aspiring Java Developer | React Developer
        </p>

        <h1 style={{ "--i": 1 }} className="rise font-display font-extrabold tracking-tight leading-[1.05] text-5xl sm:text-6xl lg:text-7xl mt-6">
          Hi, I'm Geetanshu. I build web apps that feel fast and clear.
        </h1>

        <p style={{ "--i": 2 }} className="rise mt-6 text-lg text-muted max-w-xl leading-relaxed">
          I work with React, JavaScript and Spring Boot, and I enjoy clean interfaces and solving real problems as a full-stack developer.
        </p>

        <div style={{ "--i": 3 }} className="rise mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" className="rounded-full bg-accent text-accent-fg px-6 py-3 font-semibold hover:opacity-90 hover:-translate-y-0.5 transition">
            View projects
          </a>
          <a href="/Resume.pdf" download className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold hover:border-accent hover:text-accent transition">
            <FaDownload className="text-sm" /> Download resume
          </a>
        </div>

        <div style={{ "--i": 4 }} className="rise mt-8 flex gap-3">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={s.label}
              className="size-11 grid place-items-center rounded-full border border-line text-muted text-lg hover:text-accent hover:border-accent hover:-translate-y-0.5 transition">
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div style={{ "--i": 3 }} className="rise relative mx-auto w-64 sm:w-72 md:w-full max-w-sm order-first md:order-last">
        <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-accent/50" />
        <img src={myPhoto} alt="Portrait of Geetanshu Patil" width="800" height="800" fetchPriority="high"
          className="relative w-full aspect-square object-cover rounded-[2rem] border border-line shadow-2xl shadow-black/20" />
      </div>
    </div>
  </section>
);

export default Hero;
