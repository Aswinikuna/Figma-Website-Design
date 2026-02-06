import { memo } from 'react';
import hiring from '../assets/hiring.png'
import position1 from '../assets/position1.png'
import position2 from '../assets/position2.png'
import position3 from '../assets/position3.png'
import position4 from '../assets/position4.png'

const Career = () => {
  return (
    <div>
    <div>
       <h1 className="text-center text-3xl font-bold text-white bg-blue-900 py-4 mt-10 ">
                WE ARE HIRING
                </h1>
      <section className='flex gap-20'>
        <div>
        <img src={hiring} alt="" className='w-116 ml-20' />
        </div>
      
      <div className='text-5xl font-bold w-136 mt-30  leading-snug '>
        <p><span className='text-orange-400'>"Ready to make your<br/>
mark in construction?</span><br/>
<span className='text-gray-600'>Apply today</span> <span className='text-orange-400'>and </span><br/>
<span className='text-orange-400'>let’s build together!"</span></p>
      </div>
      </section>
    </div>



    {/* section 2 */}

    <section>
      <div>
        <h1 className="text-center text-3xl font-bold text-white bg-blue-900 py-4 mt-10 ">
              OPENING PROJECTS
                </h1>
      </div>
      <div className='flex justify-evenly mt-10 '>
        <div>
<img src={position1} alt=""className=' rounded-xl  h-52 w-62' />
<p><b>Position:</b>Quality Engineer</p>
<p><b>Experience:</b>0-2 Year's</p>
<p><b>Location:</b>Visakhapatnam</p>
        </div>
        <div>
<img src={position2} alt=""className=' rounded-xl h-52 w-62'  />
<p><b>Position:</b>Safety Engineer</p>
<p><b>Experience:</b>0-2 Year's</p>
<p><b>Location:</b>Visakhapatnam</p>
        </div>
        <div >
<img src={position3} alt=""className=' rounded-xl h-52 w-62'  />
<p><b>Position:</b> Building Supervisor</p>
<p><b>Experience:</b>0-2 Year's</p>
<p><b>Location:</b>Visakhapatnam</p>
        </div>
        <div >
<img src={position4} alt="" className='rounded-xl h-52 w-62' />
<p><b>Position:</b>Building Engineer</p>
<p><b>Experience:</b>0-2 Year's</p>
<p><b>Location:</b>Visakhapatnam</p>
        </div>
      </div>
    </section>


     {/* section 2 */}
<section>
    <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-5   ">
       APPLY FOR THE POSTION</h2>
        <div className="max-w-6xl mx-auto px-12 py-10">
    
      <h2 className="text-2xl font-semibold mb-6">Personal Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <input
          type="text"
          placeholder="First Name"
          className="border border-gray-400 px-4 py-2 w-full "
        />

        <input
          type="text"
          placeholder="Middle Name"
          className="border border-gray-400 px-4 py-2 w-full "
        />

        <input
          type="text"
          placeholder="Last Name"
          className="border border-gray-400 px-4 py-2 w-full "
        />

        <input
          type="date"
          className="border border-gray-400 px-4 py-2 w-full  "
        />

        <select className="border border-gray-400 px-4 py-2 w-full ">
          <option>Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          type="text"
          placeholder="Contact No"
          className="border border-gray-400 px-4 py-2 w-full "
        />

       <input
          type="email"
          placeholder="Email"
          className="border border-gray-400 px-4 py-2 w-full h-10 "
        />


        <textarea
          placeholder="Address"
          rows="4"
          className="border border-gray-400 px-4 py-2 w-full outline-none md:col-span-2 "
        ></textarea>

      </div>

 
      <h2 className="text-2xl font-semibold mt-12 mb-6">Education</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <input
          type="text"
          placeholder="Qualification"
          className="border border-gray-400 px-4 py-2 w-full "
        />

        <input
          type="text"
          placeholder="Year of Passout"
          className="border border-gray-400 px-4 py-2 w-full "
        />

        <input
          type="text"
          placeholder="Stream"
          className="border border-gray-400 px-4 py-2 w-full "
        />
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">

        <div>
          <h3 className="text-xl font-semibold mb-4">Apply For</h3>
          <select className="border border-gray-400 px-4 py-2 w-full ">
            <option>Positions</option>
            <option>Quality Engineer</option>
            <option>Safety Engineer</option>
            <option>Building Engineer</option>
          </select>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Resume</h3>
          <div className="flex">
            <label className="bg-gray-300 px-6 py-2 font-medium cursor-pointer border border-gray-400">
              UPLOAD
              <input type="file" className="hidden" />
            </label>

            <input
              type="text"
              className="border border-gray-400 flex-1 px-3 outline-none"
              readOnly
            />
          </div>
        </div>

      </div>

   
      <div className="flex justify-center mt-12">
        <button className="bg-teal-500 hover:bg-teal-600 text-white px-12 py-2 rounded-full ">
          SUBMIT
        </button>
      </div>

    </div>
  </section>
    </div>
  );
};

export default memo(Career);