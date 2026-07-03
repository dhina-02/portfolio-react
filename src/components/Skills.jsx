import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaBootstrap,
  FaGithub,
  FaAws,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiTypescript,
  SiNextdotjs,
  SiMongodb,
  SiExpress,
  SiNodedotjs,
  SiFirebase,
  SiMysql,
  SiVercel,
} from "react-icons/si";

const skills = [
  {
    name: "HTML5",
    icon: <FaHtml5 />,
    color: "text-orange-500",
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt />,
    color: "text-blue-500",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript />,
    color: "text-yellow-400",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript />,
    color: "text-sky-500",
  },
  {
    name: "React",
    icon: <FaReact />,
    color: "text-cyan-400",
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs />,
    color: "text-white",
  },
  {
    name: "Node.js",
    icon: <SiNodedotjs />,
    color: "text-green-500",
  },
  {
    name: "Express",
    icon: <SiExpress />,
    color: "text-gray-300",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb />,
    color: "text-green-400",
  },
  {
    name: "MySQL",
    icon: <SiMysql />,
    color: "text-blue-400",
  },
  {
    name: "Tailwind",
    icon: <SiTailwindcss />,
    color: "text-cyan-400",
  },
  {
    name: "Bootstrap",
    icon: <FaBootstrap />,
    color: "text-purple-500",
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    color: "text-orange-500",
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    color: "text-white",
  },
  {
    name: "Firebase",
    icon: <SiFirebase />,
    color: "text-yellow-500",
  },
  {
    name: "AWS",
    icon: <FaAws />,
    color: "text-orange-400",
  },
  {
    name: "Vercel",
    icon: <SiVercel />,
    color: "text-white",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#07111F] py-28"
    >
      {/* Background Glow */}

      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[160px]" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[160px]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="text-cyan-400 uppercase tracking-[5px] text-sm">
            Technologies
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-cyan-500"></div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 transition duration-500 hover:-translate-y-3 hover:border-cyan-400/40"
            >
              {/* Glow */}

              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-cyan-500/5 to-blue-600/10 opacity-0 transition duration-500 group-hover:opacity-100"></div>

              <div
                className={`relative text-6xl ${skill.color} transition duration-500 group-hover:scale-125 group-hover:rotate-6`}
              >
                {skill.icon}
              </div>

              <h3 className="relative mt-8 text-lg font-semibold text-white">
                {skill.name}
              </h3>

              <p className="relative mt-2 text-sm text-gray-400">
                Professional
              </p>

              <div className="relative mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[90%] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
