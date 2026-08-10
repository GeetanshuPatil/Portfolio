import React from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaServer,
  FaDatabase,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiRedux,
  SiReactrouter,
  SiSpringboot,
  SiSpringsecurity,
  SiHibernate,
  SiPostgresql,
  SiMysql,
  SiPostman,
  SiApachemaven,
  SiJsonwebtokens,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "React", icon: <FaReact /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Redux Toolkit", icon: <SiRedux /> },
      { name: "React Router", icon: <SiReactrouter /> },
    ],
  },

  {
    title: "Backend",
    skills: [
      { name: "Java", icon: <FaJava /> },
      { name: "Spring Boot", icon: <SiSpringboot /> },
      { name: "Spring Security", icon: <SiSpringsecurity /> },
      { name: "Hibernate / JPA", icon: <SiHibernate /> },
      { name: "REST APIs", icon: <FaServer /> },
      { name: "JWT", icon: <SiJsonwebtokens /> },
    ],
  },

  {
    title: "Database & Tools",
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "SQL", icon: <FaDatabase /> },
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Maven", icon: <SiApachemaven /> },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 px-4 bg-gray-50 text-gray-900"
    >

      {/* Heading */}
      <div className="text-center mb-12">

        <h2 className="text-3xl sm:text-4xl font-bold">
          My{" "}
          <span className="text-blue-600">
            Skills
          </span>
        </h2>

        <p className="mt-3 text-gray-500 text-sm sm:text-base">
          Technologies and tools I use to build modern web applications.
        </p>

      </div>

      {/* Categories */}
      <div className="max-w-5xl mx-auto">

        {skillCategories.map((category) => (

          <div
            key={category.title}
            className="mb-12 last:mb-0"
          >

            <h3 className="text-xl font-semibold text-center mb-6 text-gray-800">
              {category.title}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

              {category.skills.map((skill, index) => (

                <div
                  key={index}
                  className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-white border border-gray-200 shadow-md hover:scale-105 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100 transition duration-300 cursor-pointer"
                >

                  <div className="text-4xl text-blue-500">
                    {skill.icon}
                  </div>

                  <p className="text-sm font-semibold tracking-wide text-gray-700 text-center">
                    {skill.name}
                  </p>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Skills;