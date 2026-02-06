import { memo } from "react";
import Homecar from "../assets/Homecar.png";
import { Facebook, Twitter, Instagram } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const Home = () => {
  return (
    <div className="relative">
      {/* Background Image */}
      <img
        src={Homecar}
        alt="Dream home"
        className="w-full h-[500px] object-cover"
      />

      {/* Overlay Text */}
      <div className="absolute top-12 left-0 w-full text-center bg-black/50 py-3 z-10">
        <h2 className="text-2xl text-white font-semibold">
          Where your dream home becomes
          <span className="block mt-2">
            our blueprint for success.
          </span>
        </h2>
      </div>

      {/* Social Icons */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-5 text-white z-10">
        <a href="#" aria-label="Facebook">
          <Facebook className="cursor-pointer hover:text-blue-500" size={24} />
        </a>

        <a href="#" aria-label="Twitter">
          <Twitter className="cursor-pointer hover:text-sky-400" size={24} />
        </a>

        <a href="#" aria-label="Instagram">
          <Instagram className="cursor-pointer hover:text-pink-500" size={24} />
        </a>

        <a href="#" aria-label="WhatsApp">
          <FaWhatsapp className="cursor-pointer hover:text-green-500 text-2xl" />
        </a>
      </div>
    </div>
  );
};

export default memo(Home);
