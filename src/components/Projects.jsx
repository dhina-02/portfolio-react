import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Portfolio Website",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200",
    description:
      "A modern responsive portfolio built with React, Tailwind CSS and Framer Motion.",
    tech: ["React", "Tailwind", "Framer Motion"],
    github: "#",
    demo: "#",
  },
  {
    title: "E-Commerce App",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200",
    description:
      "Complete shopping platform with authentication, cart and Stripe payment integration.",
    tech: ["React", "Laravel", "MySQL", "Bootstrap"],
    github: "#",
    demo: "#",
  },
  // {
  //   title: "Task Management",
  //   image:
  //     "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",
  //   description:
  //     "Collaborative task management dashboard with drag & drop functionality.",
  //   tech: ["Next.js", "Firebase", "Tailwind"],
  //   github: "#",
  //   demo: "#",
  // },
];
export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#07111F] py-28"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[180px]" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mb-20 text-center">
          <p className="text-sm uppercase tracking-[5px] text-cyan-400">
            My Work
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-cyan-500"></div>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`grid items-center gap-10 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-500 hover:border-cyan-400/30 hover:shadow-[0_0_50px_rgba(6,182,212,.15)]
              
              ${
                index % 2 === 1
                  ? "lg:grid-cols-[1fr_1.1fr]"
                  : "lg:grid-cols-[1.1fr_1fr]"
              }`}
            >
              {/* Image */}

              <div
                className={`overflow-hidden rounded-2xl ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-[320px] w-full object-cover transition duration-700 hover:scale-110"
                />
              </div>

              {/* Content */}

              <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="mb-3 text-cyan-400">Featured Project</p>

                <h3 className="text-3xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-5 leading-8 text-gray-400">
                  {project.description}
                </p>

                {/* Tech */}

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Buttons */}

                <div className="mt-8 flex gap-5">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 transition hover:border-cyan-400 hover:bg-cyan-500 hover:text-white"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold transition hover:scale-105"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
