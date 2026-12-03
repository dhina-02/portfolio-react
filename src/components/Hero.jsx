import { ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/images/profile.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#07111F] text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[180px]" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-[180px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:30px_30px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-between px-8">
        {/* Left */}
        <div className="max-w-2xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
            Full Stack Developer
          </span>

          <p className="mb-2 text-xl text-cyan-400">Hello 👋, I'm</p>

          <h1 className="text-6xl font-extrabold leading-tight">
            Dhinagaran
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Full Stack Developer
            </span>
          </h1>

          <h2 className="mt-6 text-2xl font-light text-gray-300">
            Building Web Applications & Digital Solutions
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
            With 2.5+ years of experience, I develop modern web applications
            with a focus on backend functionality, scalable architecture, API
            development, and seamless user experiences.
          </p>

          <p className="mt-4 text-sm font-medium tracking-wide text-gray-500">
            React · TypeScript · Node.js · Express · Laravel · MySQL
          </p>

          {/* Actions */}
          <div className="mt-10 flex flex-wrap gap-5">
            <a
              href="#projects"
              className="group rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold transition hover:scale-105"
            >
              View My Work
              <ArrowRight
                className="ml-2 inline duration-300 group-hover:translate-x-1"
                size={18}
              />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-cyan-500 px-8 py-4 text-cyan-400 transition hover:bg-cyan-500 hover:text-white"
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-12 flex gap-5">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full bg-white/5 p-4 transition hover:bg-cyan-500"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full bg-white/5 p-4 transition hover:bg-cyan-500"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="mailto:your-email@example.com"
              aria-label="Email"
              className="rounded-full bg-white/5 p-4 transition hover:bg-cyan-500"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Right */}
        <div className="relative hidden lg:flex">
          <div className="absolute -inset-6 rounded-full bg-cyan-500 blur-3xl opacity-30 animate-pulse"></div>

          <div className="relative">
            <div className="absolute inset-0 rounded-full border border-cyan-400/30 animate-spin-slow"></div>

            <img
              src={profile}
              alt="Dhinagaran - Full Stack Developer"
              className="relative h-[430px] w-[430px] rounded-full border-[8px] border-cyan-400 object-cover shadow-[0_0_80px_rgba(6,182,212,.5)]"
            />
          </div>
        </div>
      </div>

      {/* Scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex h-14 w-8 justify-center rounded-full border border-gray-500">
          <div className="mt-2 h-3 w-3 animate-bounce rounded-full bg-cyan-400"></div>
        </div>
      </div>
    </section>
  );
}
