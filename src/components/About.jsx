import { Briefcase, Code2, GraduationCap, Rocket } from "lucide-react";

const stats = [
  {
    icon: <Briefcase size={28} />,
    value: "1+",
    title: "Years Experience",
  },
  {
    icon: <Rocket size={28} />,
    value: "20+",
    title: "Projects Completed",
  },
  {
    icon: <Code2 size={28} />,
    value: "12+",
    title: "Technologies",
  },
  {
    icon: <GraduationCap size={28} />,
    value: "100%",
    title: "Passionate",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#07111F] py-28">
      {/* Background Glow */}

      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[180px]" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mb-16 text-center">
          <p className="uppercase tracking-[6px] text-cyan-400 text-sm">
            Get To Know Me
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-cyan-500"></div>
        </div>

        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Side */}

          <div>
            <h3 className="text-4xl font-bold leading-tight text-white">
              Frontend-focused
              <span className="block text-cyan-400">Full Stack Developer</span>
            </h3>

            <p className="mt-8 leading-9 text-lg text-gray-300">
              Hi, I'm{" "}
              <span className="font-semibold text-cyan-400">Dhinagaran</span>, a
              passionate developer who enjoys building beautiful, responsive,
              and scalable web applications using modern technologies.
            </p>

            <p className="mt-6 leading-9 text-lg text-gray-400">
              I specialize in creating intuitive user interfaces with React,
              Tailwind CSS, JavaScript, and TypeScript while also developing
              secure backend solutions with Node.js and databases. My goal is to
              deliver fast, clean, and engaging digital experiences.
            </p>

            <button className="mt-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white transition hover:scale-105">
              Download Resume
            </button>
          </div>

          {/* Right Side */}

          <div className="grid grid-cols-2 gap-6">
            {stats.map((item) => (
              <div
                key={item.title}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40"
              >
                <div className="inline-flex rounded-2xl bg-cyan-500/10 p-4 text-cyan-400 transition group-hover:scale-110">
                  {item.icon}
                </div>

                <h3 className="mt-6 text-4xl font-bold text-white">
                  {item.value}
                </h3>

                <p className="mt-2 text-gray-400">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
