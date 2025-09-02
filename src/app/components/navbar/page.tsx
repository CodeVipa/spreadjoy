// components/Navbar.tsx
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className=" bg-white/50  px-8 py-4 sticky top-0 z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo & Brand */}
        <div className="flex items-center space-x-3">
          <Image
            src="/images/logo.jpg"
            alt="Logo"
            width={48}
            height={48}
            className="rounded-full"
          />
          <span className="font-sans text-xl text-green-800 tracking-wide">
            SpreadJoy
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-10 font-semibold">
          <a
            href="/"
            className="text-gray-700 hover:text-green-800 transition-colors duration-200"
          >
            Home
          </a>
          <a
            href="/join"
            className="text-gray-700 hover:text-green-800 transition-colors duration-200"
          >
            Join Us
          </a>
          <a
            href="/about"
            className="text-gray-700 hover:text-green-800 transition-colors duration-200"
          >
            About
          </a>
          <a
            href="/projects"
            className="text-gray-700 hover:text-green-800 transition-colors duration-200"
          >
            Projects
          </a>
          <a
            href="/donate"
            className="bg-green-800 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition duration-200"
          >
            Donate
          </a>
        </div>
      </div>
    </nav>
  );
}
