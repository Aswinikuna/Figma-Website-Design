import constructionbg from "../assets/construction-bg.png";
import ourpromisebg from "../assets/ourpromisebg.png";
import safety from "../assets/safety.png";
import quality from "../assets/quality.png";
import innovation from "../assets/Innovation.png";
import customer from "../assets/customer.png";
import andrew from "../assets/andrew.png";

const AboutUs = () => {
  return (
    <div className="w-full bg-[#fdf6dc]">

      {/* ABOUT US HEADER */}
      <div className="bg-[#061F3E] py-4">
        <h2 className="text-center text-white text-2xl font-bold tracking-wide">
          ABOUT US
        </h2>
      </div>

      {/* ABOUT CONTENT */}
      <section className="relative max-w-6xl mx-auto min-h-[600px] overflow-hidden">

        {/* Background image */}
        <img
          src={constructionbg}
          alt="construction"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        {/* Text */}
        <div className="relative z-10 p-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0b2c55] mb-6">
            Building Excellence for Over a Decade
          </h1>

          <p className="text-lg md:text-xl text-gray-800 leading-relaxed max-w-4xl mx-auto">
            We are more than just a construction company; we are builders of
            dreams, architects of innovation, and creators of lasting
            impressions. With a rich legacy spanning 10 years, we have
            established ourselves as a trusted name in the construction
            industry.
          </p>

          <button className="mt-8 bg-[#0b2c55] text-white px-6 py-2 rounded-md hover:bg-[#094070] transition">
            View More
          </button>
        </div>
      </section>

      {/* OUR PROMISE */}
      <section>
        <div className="bg-[#061F3E] p-6 text-white font-bold text-center">
          <h2 className="text-2xl">OUR PROMISE</h2>
        </div>

        <div
          className="relative w-full h-[700px] bg-cover bg-center"
          style={{ backgroundImage: `url(${ourpromisebg})` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>

          <div className="relative z-10 flex gap-20 justify-center">

            {/* Quality */}
            <div className="bg-white w-56 h-72 mt-44 rounded-lg text-center">
              <img src={quality} className="h-36 w-full object-cover" />
              <h3 className="bg-blue-300 p-1 font-semibold">Quality</h3>
              <p className="p-2 text-sm">
                We never compromise on quality. 
                Our work speaks for itself, showcasing the highest standards in craftsmanship.
              </p>
            </div>

            {/* Safety & Innovation */}
            <div className="grid grid-rows-2 gap-9 mt-8">
              <div className="bg-white w-60 h-72 rounded-lg text-center">
                <img src={safety} className="h-36 w-full object-cover" />
                <h3 className="bg-blue-300 p-1 font-semibold">Safety</h3>
                <p className="p-2 text-sm">We never compromise on quality.
                   Our work speaks for itself, showcasing the highest standards in craftsmanship.</p>
              </div>

              <div className="bg-white w-60 h-72 rounded-lg text-center">
                <img src={innovation} className="h-36 w-full object-cover" />
                <h3 className="bg-blue-300 p-1 font-semibold">Innovation</h3>
                <p className="p-2 text-sm">We never compromise on quality. 
                  Our work speaks for itself, showcasing the highest standards in craftsmanship.</p>
              </div>
            </div>

            {/* Customer */}
            <div className="bg-white w-60 h-72 mt-44 rounded-lg text-center">
              <img src={customer} className="h-36 w-full object-cover" />
              <h3 className="bg-blue-300 p-1 font-semibold">
                Customer-Centric Approach
              </h3>
              <p className="p-2 text-sm">We never compromise on quality. 
                Our work speaks for itself, showcasing the highest standards in craftsmanship.</p>
            </div>

          </div>
        </div>
      </section>

      {/* OUR TEAM */}
      <section>
        <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-5">
          OUR TEAM
        </h2>

        <div className="relative min-h-[700px] md:min-h-[830px] w-full overflow-hidden">

          <div className="absolute inset-0 bg-[#004D59]"></div>

          <div
            className="absolute inset-0 bg-white"
            style={{ clipPath: "polygon(0 0, 52% 0, 0 100%)" }}
          ></div>

          <div className="relative z-10 flex flex-col items-center pt-12">

            <div className="flex flex-col md:flex-row gap-20 mb-16">

              {[1, 2].map((_, i) => (
                <div key={i} className="relative">
                  <img src={andrew} className="w-96 rounded-2xl shadow-xl" />
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#004D59] text-white px-6 py-3 rounded-xl text-center">
                    <h3 className="font-bold text-xl">Andrew J</h3>
                    <p>Managing Director</p>
                  </div>
                </div>
              ))}

            </div>

           <div className="text-center text-white max-w-5xl px-6 space-y-6">
  <p className="text-lg md:text-2xl leading-relaxed">
    Wish you success in your journey toward finding your perfect property.
    Whether you’re looking for your dream home, a solid investment,
    or a space to grow your business, we are here to support you every step
    of the way.
  </p>

  <h3 className="text-2xl md:text-3xl font-bold">
    We are here to support you every step of the way.
  </h3>

  <p className="text-lg md:text-2xl opacity-90">
    Your trust is our greatest asset, and we are committed to delivering
    excellence in service, transparency, and the expertise needed to help
    you make the best decisions.
  </p>
</div>


          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
