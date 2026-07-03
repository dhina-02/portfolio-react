import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#07111F] py-28"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[180px]" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mb-20 text-center">
          <p className="text-sm uppercase tracking-[5px] text-cyan-400">
            Get In Touch
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Contact{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-cyan-500"></div>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Side */}

          <div>
            <h3 className="text-3xl font-bold text-white">
              Let's Build Something Amazing 🚀
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              Have an idea, project, or opportunity? Feel free to reach out. I'm
              always open to discussing new work, collaborations, or just having
              a friendly chat.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                <div className="rounded-xl bg-cyan-500/10 p-4 text-cyan-400">
                  <FaEnvelope size={20} />
                </div>

                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="text-white">yourmail@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                <div className="rounded-xl bg-cyan-500/10 p-4 text-cyan-400">
                  <FaPhoneAlt size={20} />
                </div>

                <div>
                  <p className="text-sm text-gray-400">Phone</p>
                  <p className="text-white">+91 XXXXX XXXXX</p>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                <div className="rounded-xl bg-cyan-500/10 p-4 text-cyan-400">
                  <FaMapMarkerAlt size={20} />
                </div>

                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-white">Tamil Nadu, India</p>
                </div>
              </div>
            </div>

            {/* Social */}

            <div className="mt-10 flex gap-5">
              <a
                href="#"
                className="rounded-full bg-white/5 p-4 transition hover:bg-cyan-500 hover:scale-110"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="#"
                className="rounded-full bg-white/5 p-4 transition hover:bg-cyan-500 hover:scale-110"
              >
                <FaLinkedin size={22} />
              </a>
            </div>
          </div>

          {/* Right Side */}

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <form className="space-y-6">
              <div>
                <label className="mb-2 block text-gray-300">Full Name</label>

                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-white/10 bg-[#0F172A] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-gray-300">Email</label>

                <input
                  type="email"
                  placeholder="john@gmail.com"
                  className="w-full rounded-xl border border-white/10 bg-[#0F172A] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-gray-300">Subject</label>

                <input
                  type="text"
                  placeholder="Project Discussion"
                  className="w-full rounded-xl border border-white/10 bg-[#0F172A] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-gray-300">Message</label>

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0F172A] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <button className="flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white transition hover:scale-105">
                <FaPaperPlane />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
