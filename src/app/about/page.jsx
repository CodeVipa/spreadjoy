import { FaHandsHelping, FaRocket, FaSeedling, FaDonate, FaHandshake } from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-green-50">
      {/* Who We Are Section */}
      <div className="text-center py-10 px-6">
        <h1 className="text-4xl text-green-950 font-sans mb-6">Who we are</h1>
        <p className="max-w-2xl mx-auto text-gray-700">
          SpreadJoy is a community-driven organization dedicated to bringing hope, compassion, 
          and positive change to those in need. We believe that small acts of kindness can create 
          a ripple effect that transforms lives and strengthens communities.
        </p>
      </div>

      {/* Mission, Vision, Impact Cards */}
      <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 px-6 pb-16">
        {/* Mission */}
        <div className="bg-gray-200 flex-1 rounded-lg p-6 text-center">
          <FaHandsHelping className="text-green-800 text-5xl mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-sans mb-4 text-green-800">Our Mission</h2>
          <p className="text-gray-700">
            Our mission is to uplift vulnerable groups by providing access to education, clean water, 
            and essential resources. We work hand in hand with local communities to build sustainable 
            solutions that inspire dignity, equality, and growth.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-gray-200 flex-1 rounded-lg p-6 text-center">
          <FaRocket className="text-green-800 text-5xl mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-sans mb-4 text-green-800">Our Vision</h2>
          <p className="text-gray-700">
            We envision a world where every individual has the opportunity to thrive, regardless of 
            background or circumstance. Through unity, compassion, and innovation, we aim to create 
            a brighter, more inclusive future for all.
          </p>
        </div>

        {/* Impact */}
        <div className="bg-gray-200 flex-1 rounded-lg p-6 text-center">
          <FaSeedling className="text-green-800 text-5xl mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-sans mb-4 text-green-800">Our Impact</h2>
          <p className="text-gray-700">
            From supporting individuals and families in need to offering assistance wherever it is 
            most needed, our projects aim to improve lives and bring hope every day. With the help 
            of our partners, volunteers, and generous donors, we continue to reach more communities 
            and spread kindness to those who need it most.
          </p>
        </div>
      </div>

      {/* Join Us Section */}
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
    </div>
  );
};

export default About;
