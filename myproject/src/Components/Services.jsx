import { memo } from "react";
import Building from "../assets/Building.png";
import Gated from "../assets/Gated.png";
import Apartment from "../assets/Apartment.png";
import Factory from "../assets/Factory.png";
import Renovation from "../assets/Renovation.png";
import Map from "../assets/Map.png";
import Group from "../assets/Group.png";
import Project1 from "../assets/Project1.png";
import Project2 from "../assets/Project2.png";

import Constructions from "../assets/Constructions.png";
import Planning from "../assets/Planning.png";
import Buildings from "../assets/Buildings.png";
import Architecture from "../assets/Architecture.png";

import ElianaAsher from "../assets/Eliana Asher.png";
import JessyJohnson from "../assets/Jessy Johnson.png";

import {
  ClipboardCheck,
  TrendingUp,
  Users,
  CalendarCheck,
  BadgeCheck,
} from "lucide-react";


const services = [
  { img: Building, title: "Building Constructions" },
  { img: Gated, title: "Gated Communities" },
  { img: Apartment, title: "Apartment Development" },
  { img: Factory, title: "Factory Constructions" },
  { img: Renovation, title: "Renovation" },
  { img: Map, title: "Map Projects" },
];
const stats = [
  { icon: ClipboardCheck, value: "20+", label: "PROJECTS" },
  { icon: TrendingUp, value: "100+", label: "GROWTH RATIO" },
  { icon: Users, value: "200+", label: "HAPPY CLIENTS" },
  { icon: CalendarCheck, value: "ON TIME", label: "DELIVERY" },
  { icon: BadgeCheck, value: "HIGH", label: "QUALITY" },
];

const Services = () => {
  return (
    <section>
      {/* Header */}
      <div className="h-16 w-full bg-[#061F3E] mt-12 flex items-center justify-center">
        <h1 className="text-3xl font-bold text-white">OUR SERVICES</h1>
      </div>

      {/* Cards */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-12">
        {services.map((item, index) => (
          <div
            key={index}
            className="rounded-xl shadow-lg overflow-hidden bg-white hover:shadow-2xl transition"
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-52 object-cover"
            />

            {/* Content */}
            <div className="p-5 text-center">
              <h2 className="font-semibold text-lg bg-blue-100 py-2 rounded">
                {item.title}
              </h2>

              <p className="text-gray-600 text-sm mt-4">
                "From vision to reality, we construct your dreams."
              </p>

              <button className="mt-5 bg-[#061F3E] text-white px-6 py-2 rounded-md hover:bg-blue-800">
                View more
              </button>
            </div>
          
          </div>
        ))}
      </div>
    
        <div className="h-16 w-full bg-[#061F3E] mt-12 flex items-center justify-center">
        <h1 className="text-3xl font-bold text-white">SUCCESS GROWTH</h1>
      </div>
      
      <section className="mt-12 bg-white py-10">
  <div className="flex justify-center gap-8 flex-wrap">
    {stats.map((item, index) => {
      const Icon = item.icon;
      return (
        <div
          key={index}
          className="w-36 h-36 rounded-full bg-gradient-to-b from-blue-500 to-blue-800 flex flex-col items-center justify-center text-white shadow-lg"
        >
          <Icon size={36} />
          <h2 className="font-bold text-lg mt-2">{item.value}</h2>
          <p className="text-sm mt-1">{item.label}</p>
        </div>
      );
    })}
  </div>
</section>

    </section>
    
  );
};

export default memo(Services);

