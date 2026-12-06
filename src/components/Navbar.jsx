import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";

const links = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* ignore */ }
  };

  const linkCls = (id) =>
    `px-3 py-2 rounded-full text-sm font-medium transition-colors ${
      active === id ? "bg-accent/15 text-accent" : "text-muted hover:text-fg"
    }`;

  return (
    <header className="fixed top-3 inset-x-0 z-50 px-3">
      <nav
        aria-label="Main"
        className={`mx-auto max-w-5xl rounded-2xl border px-4 py-2.5 flex items-center justify-between backdrop-blur-xl transition-colors ${
          scrolled || open ? "bg-surface/80 border-line shadow-lg shadow-black/10" : "bg-transparent border-transparent"
        }`}
      >
        <a href="#home" className="font-display text-lg font-extrabold tracking-tight">
          Geetanshu<span className="text-accent">.</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={linkCls(l.id)} aria-current={active === l.id ? "page" : undefined}>
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="size-9 grid place-items-center rounded-full border border-line text-muted hover:text-fg hover:border-accent transition-colors"
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="md:hidden size-9 grid place-items-center rounded-full border border-line text-muted"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden mx-auto max-w-5xl mt-2 rounded-2xl border border-line bg-surface/95 backdrop-blur-xl p-2 flex flex-col">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className={`${linkCls(l.id)} rounded-xl py-3`}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
