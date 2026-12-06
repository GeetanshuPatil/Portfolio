import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub, FaJava, FaServer, FaDatabase } from "react-icons/fa";
import { SiTailwindcss, SiRedux, SiReactrouter, SiSpringboot, SiSpringsecurity, SiHibernate, SiPostgresql, SiMysql, SiPostman, SiApachemaven, SiJsonwebtokens } from "react-icons/si";

const skillCategories = [
  { title: "Frontend", note: "Interfaces and state", skills: [
    { name: "HTML5", icon: <FaHtml5 /> }, { name: "CSS3", icon: <FaCss3Alt /> }, { name: "JavaScript", icon: <FaJs /> },
    { name: "React", icon: <FaReact /> }, { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    { name: "Redux Toolkit", icon: <SiRedux /> }, { name: "React Router", icon: <SiReactrouter /> } ] },
  { title: "Backend", note: "APIs and security", skills: [
    { name: "Java", icon: <FaJava /> }, { name: "Spring Boot", icon: <SiSpringboot /> },
    { name: "Spring Security", icon: <SiSpringsecurity /> }, { name: "Hibernate / JPA", icon: <SiHibernate /> },
    { name: "REST APIs", icon: <FaServer /> }, { name: "JWT", icon: <SiJsonwebtokens /> } ] },
  { title: "Database & Tools", note: "Data and workflow", skills: [
    { name: "PostgreSQL", icon: <SiPostgresql /> }, { name: "MySQL", icon: <SiMysql /> }, { name: "SQL", icon: <FaDatabase /> },
    { name: "Git", icon: <FaGitAlt /> }, { name: "GitHub", icon: <FaGithub /> },
    { name: "Postman", icon: <SiPostman /> }, { name: "Maven", icon: <SiApachemaven /> } ] },
];

const Skills = () => (
  <section id="skills" className="px-5 py-24 border-t border-line">
    <div className="max-w-5xl mx-auto">
      <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">Skills</h2>
      <p className="mt-3 text-muted max-w-lg">The technologies and tools I use to build modern web applications.</p>

      <div className="mt-12 divide-y divide-line border-y border-line">
        {skillCategories.map((c) => (
          <div key={c.title} className="grid md:grid-cols-[14rem_1fr] gap-4 md:gap-10 py-8">
            <div>
              <h3 className="font-display text-xl font-bold">{c.title}</h3>
              <p className="text-sm text-muted mt-1">{c.note}</p>
            </div>
            <ul className="flex flex-wrap gap-3">
              {c.skills.map((s) => (
                <li key={s.name} className="group inline-flex items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium hover:border-accent hover:-translate-y-0.5 transition">
                  <span className="text-xl text-muted group-hover:text-accent transition-colors">{s.icon}</span>
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
