import { memo } from "react";
import { Search } from "lucide-react";

const Header = () => {
  return (
    <header className="w-full fixed z-90 bg-[#fff7dd] ">
      <div className="flex  items-center justify-around p-3 shadow-2xl">

        {/* Left Navigation */}
        <nav className="flex gap-10 text-lg font-medium text-black">
          <a
            href="#home"
            className="hover:underline underline-offset-8 decoration-3">
            Home
          </a>
          <a href="#about" className="hover:underline underline-offset-8 decoration-3">
            About
          </a>
          <a href="#projects" className="hover:underline underline-offset-8 decoration-3">
            Projects
          </a>
          <a href="#services" className="hover:underline underline-offset-8 decoration-3">
            Services
          </a>
          <a href="#career" className="hover:underline underline-offset-8 decoration-3">
            Career
          </a>
        </nav>

        <div className="flex items-center border border-gray-400 rounded-full overflow-hidden bg-[#fffbe8]">
          <input
            type="text"
            placeholder="Search by keywords"
            className="w-80 outline-none bg-transparent text-gray-700 pl-3"
          />
          <button className="bg-[#0d3b66] px-3 py-2 text-white">
            <Search size={20} />
          </button>
        </div>

      </div>
    </header>
  );
};

export default memo(Header);

