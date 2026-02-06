import { memo } from "react";
import bgimage3 from "../assets/bgimage3.png";
import bgimage4 from "../assets/bgimage4.png";

import house1 from "../assets/house1.png";
import house2 from "../assets/house2.png";
import house3 from "../assets/house3.png";
import house4 from "../assets/house4.png";

import project1 from "../assets/Project1.png";
import project2 from "../assets/Project2.png";

const Projects1 = () => {
  return (
    <section className="w-full">

      {/* PROJECTS HEADER */}
      <div className="bg-[#061F3E] py-4">
        <h1 className="text-center text-3xl font-bold text-white">
          PROJECTS
        </h1>
      </div>

      {/* BACKGROUND SECTION */}
      <section
        className="relative min-h-screen bg-cover bg-center flex items-center justify-center px-4"
        style={{ backgroundImage: `url(${bgimage3})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <h1 className="relative text-white text-4xl md:text-5xl text-center leading-snug">
          “Your satisfaction drives us;<br />
          we build relationships as we<br />
          build structures.”
        </h1>
      </section>

      {/* CURRENT PROJECTS */}
      <section>
        <div className="bg-[#061F3E] py-4 mt-10">
          <h2 className="text-center text-3xl font-bold text-white">
            OUR CURRENT PROJECTS
          </h2>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 place-items-center py-10 px-6">

          <ProjectCard
            img={house1}
            title="Book Your Flat"
            place="Achuthapuram CBM Compound"
          />

          <ProjectCard
            img={house2}
            title="Book Your Individual House"
            place="Anandapuram, Gambhiram"
          />

          <ProjectCard
            img={house3}
            title="Book Your Villas"
            place="Srikakulam, NTPC"
          />

          <ProjectCard
            img={house4}
            title="Book Your Gated Communities"
            place="Gopalapatnam, Simhachalam"
          />

        </div>
        <section className='bg-amber-50 mt-5 max-w-7xlx'>
                <div>
                    <h1 className='font-bold text-center text-2xl'>Our Journey</h1>
                    <p>Our journey began a decade ago with a vision to redefine construction practices and set new benchmarks for quality, efficiency,
                         and sustainability. Over the years, we have evolved, adapted, and grown, always striving to exceed expectations.
</p>
                </div><br/>
                <div>
                    <h1 className='font-bold text-center text-2xl '>Our Expertise</h1>
                    <p>Nithish Infracon specializes in taking on a wide spectrum of construction projects. Whether it's residential, 
                        commercial, industrial, or infrastructure development, we have the expertise, resources, and commitment to deliver excellence.
                         Our team of seasoned professionals brings a wealth of knowledge and experience to every project, ensuring precision and perfection in every detail.</p>
                </div><br/>
                <div>
                    <h1 className='font-bold text-center text-2xl '>What Sets Us Apart</h1>
                    <p>At Nithish Infracon, we believe that what sets us apart is our unwavering commitment to quality, safety, 
                        and customer satisfaction. We understand that every project is a partnership, and we work closely with our
                         clients to bring their visions to life. Our dedication to using cutting-edge technology and sustainable 
                         construction practices not only ensures the longevity of our structures but also minimizes our environmental footprint.</p>
                </div><br/>

                <div>
                    <h1 className='font-bold text-center text-2xl '>Our Promise</h1>
                    <p><b>Quality:</b> We never compromise on quality. Our work speaks for itself, showcasing the highest standards in craftsmanship.</p><br/>
                    <p><b>Safety: </b>Safety is paramount. We are committed to creating a secure work environment for our team and stakeholders.</p><br/>
                    <p><b>Customer-Centric Approach:</b> Our clients are at the heart of everything we do. We listen, collaborate, and deliver on promises</p><br/>
                    <p><b>Innovation:</b> We embrace innovation and constantly seek better, more efficient ways to build.</p><br/>
                </div><br/>

                <div>
                    <h1 className='font-bold text-center text-2xl '>Our Future</h1>
                    <p>As we move forward, our commitment to excellence remains steadfast. We look to the future with optimism and determination, ready to take on new challenges
                         and continue building a better world.</p>
                </div><br/>
                
                <div>
                    <p className='font-bold text-3xl '>
Join us on our journey to build the future, one project at a time.
Thank you for considering Nithish Infracon Pvt Ltd for your construction needs.</p>
                </div>
            </section>
      </section>

      {/* UPCOMING PROJECTS */}
      <section>
        <h1 className="text-center text-3xl font-bold text-white bg-[#061F3E] py-4 mt-10">
          OUR UPCOMING PROJECTS
        </h1>

        <div
          className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
          style={{ backgroundImage: `url(${bgimage4})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>

          <div className="relative z-10 flex flex-col md:flex-row gap-20">
            <img src={project1} className="w-80 rounded-xl shadow-lg" />
            <img src={project2} className="w-80 rounded-xl shadow-lg" />
          </div>
        </div>
      </section>

    </section>
  );
};

/* Reusable Project Card */
const ProjectCard = ({ img, title, place }) => (
  <div className="flex flex-col gap-2 w-56 text-center">
    <img src={img} className="h-44 rounded-2xl object-cover" />
    <h3 className="border-b text-gray-700">{title}</h3>
    <p className="font-bold">{place}</p>
    <p className="font-bold">VSKP</p>
  </div>
);

export default memo(Projects1);
