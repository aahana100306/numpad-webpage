import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[##050505]/80 border-b border-slate-800">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <div className="flex items-center gap-3">
            <img
                src="/logo.webp"
                alt="Numpad Controller Logo"
                className="h-12 w-auto object-contain"
            />
        </div>

        <div className="font-terminal flex gap-8 text-gray-300">

          <a
            href="#overview"
            className="font-terminal hover:text-red-500 transition"
          >
            Overview
          </a>

          <a
            href="#features"
            className="font-terminal hover:text-red-500 transition"
          >
            Features
          </a>

          <Link
            to="/keymap"
            className="font-terminal hover:text-red-500 transition"
          >
            Keymap
          </Link>

          <a
            href="#team"
            className="font-terminal hover:text-red-500 transition"
          >
            Team
          </a>

        </div>

      </div>

    </header>
  );
}

export default Header;