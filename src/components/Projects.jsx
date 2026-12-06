import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import img01 from "../assets/ecomm.webp";
import gamingGearImg from "../assets/gaming-gear.webp";

const projectData = [
  {
    title: "Gaming Gear E-Commerce Website",
    desc: "A responsive gaming peripherals e-commerce website with product listing, search, filtering, cart, wishlist, authentication UI, and dark mode support.",
    image: gamingGearImg,
    tech: ["React.js", "Redux Toolkit", "Tailwind CSS", "React Router", "Cloudflare"],
    live: "https://finale-gaming-gear-store.pages.dev/",
    github: "https://github.com/GeetanshuPatil/finale-gaming-gear-store",
  },
  {
    title: "Ecomm React App",
    desc: "A fully functional e-commerce application with authentication, cart management, and a complete checkout flow. Includes protected routes and persistent state.",
    tech: ["React", "Redux Toolkit", "Tailwind CSS", "React Router"],
    live: "https://ecomm-react-app-omega.vercel.app/",
    github: "https://github.com/GeetanshuPatil/Ecomm-react-app",
    image: img01,
  },
];

const Projects = () => (
  <section id="projects" className="px-5 py-24 border-t border-line">
    <div className="max-w-5xl mx-auto">
      <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">Projects</h2>
      <p className="mt-3 text-muted max-w-lg">Some of the projects I have built.</p>

      <div className="mt-14 flex flex-col gap-20">
        {projectData.map((p, i) => (
          <article key={p.title} className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <a href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} live demo`}
              className={`group block overflow-hidden rounded-3xl border border-line bg-surface shadow-xl shadow-black/10 ${i % 2 ? "md:order-last" : ""}`}>
              <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" width="1200"
                className="w-full h-64 object-contain object-centre group-hover:scale-105 transition-transform duration-500" />
            </a>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-4 text-muted leading-relaxed">{p.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="text-xs font-medium rounded-full border border-line px-3 py-1 text-muted">{t}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={p.live} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-fg px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition">
                  Live demo <FaExternalLinkAlt className="text-xs" />
                </a>
                <a href={p.github} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-accent hover:text-accent transition">
                  <FaGithub /> Source code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
