import { memo } from "react";
import { Circle, MapPin } from "lucide-react";

import Project1 from "../assets/Project1.png";
import Project2 from "../assets/Project2.png";

import Constructions from "../assets/Constructions.png";
import Planning from "../assets/Planning.png";
import Buildings from "../assets/Buildings.png";
import Architecture from "../assets/Architecture.png";

import ElianaAsher from "../assets/Eliana Asher.png";
import JessyJohnson from "../assets/Jessy Johnson.png";
// import Vector from "../assets/Vector (3).png"; // OPTIONAL

const Projects = () => {
  return (
    <section className="bg-[#FBF5DF]">

      {/* Header */}
      <div className="h-16 bg-[#061F3E] mt-12 flex justify-center items-center">
        <h1 className="text-3xl font-bold text-white">
          EXPERTISE PROJECTS
        </h1>
      </div>

      {/* Projects */}
      <div className="flex flex-wrap justify-center gap-10 mt-10">
        {[
          { img: Project1, label: "Apartments" },
          { img: Project2, label: "Villas" },
        ].map((p, i) => (
          <div key={i} className="relative w-80 h-64 rounded-2xl overflow-hidden">
            <img src={p.img} className="w-full h-full object-cover" />
            <span className="absolute bottom-4 left-4 bg-white px-4 py-1 rounded font-semibold">
              {p.label}
            </span>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-6">
        {[...Array(6)].map((_, i) => (
          <Circle key={i} size={12} fill="#bdbdbd" stroke="none" />
        ))}
      </div>

      {/* Quote */}
      <div className="h-14 bg-[#061F3E] mt-8 flex items-center justify-center">
        <h1 className="text-3xl font-bold text-white">GET A QUOTE</h1>
      </div>

      {/* Expertise + Form */}
      <div className="flex flex-col lg:flex-row justify-around gap-12 mt-10 px-6 py-10 bg-amber-50">

        {/* Expertise */}
        <div className="max-w-md text-center">
          <h2 className="text-xl font-semibold mb-6">
            We are expert in this field <br /> since almost 10 years.
          </h2>

          <div className="grid grid-cols-2 gap-10">
            {[
              { img: Constructions, label: "Constructions" },
              { img: Planning, label: "Planning" },
              { img: Buildings, label: "Buildings" },
              { img: Architecture, label: "Architecture" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center bg-white p-4">
                <img src={item.img} className="w-20" />
                <p className="mt-2 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <form className="bg-[#2C4D60] p-6 rounded-2xl w-full max-w-md space-y-6">
          <div className="flex gap-3">
            <input className="w-1/2 p-2 rounded bg-transparent border text-white" placeholder="First Name" />
            <input className="w-1/2 p-2 rounded bg-transparent border text-white" placeholder="Last Name" />
          </div>

          <div className="flex gap-3">
            <input className="w-1/2 p-2 rounded bg-transparent border text-white" placeholder="Contact No" />
            <input className="w-1/2 p-2 rounded bg-transparent border text-white" placeholder="Email ID" />
          </div>

          <textarea rows={6} className="w-full p-2 rounded bg-transparent border text-white" placeholder="Message" />

          <button className="block mx-auto bg-blue-500 text-white px-8 py-2 rounded">
            Submit
          </button>
        </form>
      </div>

      {/* Clients */}
      <div className="bg-[#061F3E] text-center p-4">
        <h1 className="text-white text-3xl font-bold">OUR HAPPY CLIENTS</h1>
      </div>

      <div className="flex flex-wrap justify-center gap-12 mt-10 pb-16">
        {[
          { img: ElianaAsher, name: "Eliana Asher", role: "Software Engineer", loc: "Vizag, CBM Compound" },
          { img: JessyJohnson, name: "Jessy Johnson", role: "Business Owner", loc: "Hyderabad, NTPC" },
        ].map((c, i) => (
          <div key={i} className="text-center">
            <img src={c.img} className="h-44 w-48 mx-auto rounded-2xl shadow-md" />
            <h2 className="mt-4 font-semibold">{c.name}</h2>
            <p>{c.role}</p>
            <div className="flex justify-center items-center gap-2 text-sm text-gray-500 mt-2">
              <MapPin size={16} className="text-cyan-500" />
              {c.loc}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default memo(Projects);
