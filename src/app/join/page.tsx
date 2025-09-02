// components/JoinUs.tsx
import { FaHandsHelping, FaDonate, FaHandshake } from "react-icons/fa";

export default function JoinUs() {
  return (
       <section className="py-16 px-6">
           <div>
               <h1 className="text-4xl text-center text-green-950 font-sans mb-6"> Join the Movement </h1>
               <p className="max-w-6xl mx-auto text-gray-700">Every small act of kindness can create a ripple that transforms lives. By volunteering, donating, or partnering with us, you become part of a community committed to spreading hope, compassion, and positive change. Together, we can uplift those in need, strengthen communities, and build a brighter future for all</p>
           </div>
   
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto py-8 ">
             {/* Volunteer */}
             <div className="  rounded-xl p-8 flex flex-col items-center text-center hover:scale-105 transform transition duration-300">
               <FaHandsHelping className="text-[#04200f] text-5xl mb-4" />
               <h3 className="text-xl font-sans mb-2">Volunteer</h3>
               <p className="text-gray-600 mb-4">
                 Join our team of passionate volunteers and help make a difference in your community.
               </p>
               <a
                 href="/volunteer"
                 className="bg-green-800 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition"
               >
                 Sign Up
               </a>
             </div>
   
             {/* Donate */}
             <div className="  rounded-xl p-8 flex flex-col items-center text-center hover:scale-105 transform transition duration-300">
               <FaDonate className="text-green-800 text-5xl mb-4" />
               <h3 className="text-xl font-sans mb-2">Donate</h3>
               <p className="text-gray-600 mb-4">
                 Support our projects and help us bring hope and assistance to more people in need.
               </p>
               <a
                 href="/donate"
                 className="bg-green-800 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition"
               >
                 Give Now
               </a>
             </div>
   
             {/* Partner */}
             <div className="  rounded-xl p-8 flex flex-col items-center text-center hover:scale-105 transform transition duration-300">
               <FaHandshake className="text-[#04200f] text-5xl mb-4" />
               <h3 className="text-xl font-sans mb-2">Partner</h3>
               <p className="text-gray-600 mb-4">
                 Collaborate with us to expand our reach and create meaningful impact together.
               </p>
               <a
                 href="/partner"
                 className="bg-green-800 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition"
               >
                 Connect
               </a>
             </div>
           </div>
         </section>
  );
}
