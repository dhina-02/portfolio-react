export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 z-50 -translate-x-1/2">
      <div className="rounded-full border border-white/10 bg-white/5 px-10 py-4 backdrop-blur-xl shadow-2xl">
        <ul className="flex gap-10 font-medium text-gray-300">
          <li>
            <a className="text-cyan-400" href="#">
              Home
            </a>
          </li>

          <li>
            <a className="hover:text-cyan-400" href="#">
              About
            </a>
          </li>

          <li>
            <a className="hover:text-cyan-400" href="#">
              Skills
            </a>
          </li>

          <li>
            <a className="hover:text-cyan-400" href="#">
              Projects
            </a>
          </li>

          <li>
            <a className="hover:text-cyan-400" href="#">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
