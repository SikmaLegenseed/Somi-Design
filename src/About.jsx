import React, { useState } from "react";
import Navbar from "./Navbar";
import studioImg from "./assets/idan.png"; 
import { Link } from "react-router-dom"; // Tambahkan di bagian import
import Footer from "./Footer";

const About = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-cream min-h-screen">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <div className="flex items-center justify-center px-8 py-16">
        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Text Section */}
          <div className="mt-24">
            <h2 className="text-4xl font-semibold text-gray-800 mb-8 font-sans">About Us</h2>
            <div className="space-y-6 text-lg text-gray-800 font-light font-sans">
              <p>
                Somia Design Studio has ventured throughout Indonesia with projects in Bali, Jakarta, Surabaya, Labuan Bajo, West Sumba, and other parts of Indonesia.
              </p>
              <p>
                Somia Design Studio was founded by Widiadnyana as First Principal. Widi graduated from Parahyangan Catholic University (UNPAR) in Bandung, Indonesia, with more than 20 years experience in architectural design. Prior to Somia, Widi had worked at PT Airmas Asri in Jakarta and in various offices in Singapore such as Surbana Jurong Pte Ltd, Andy Fisher Workshop, CPG Consultants.
              </p>
              <p>
                Established as a design-oriented boutique studio, the studio maintains a small team size. Somia’s projects are typically concentrated in private residences, resorts, hotels, and other estate type commissions. A strong expression of materiality is present in our projects, stemming from a desire to research, innovate and adapt to its surrounding context and to the Client’s dream.
              </p>
              <p>
                At Somia, every day is never the same, and we love it.
              </p>
            </div>
          </div>
          {/* Image Section */}
          <div className="mt-24 flex items-center justify-center">
            <img
              src={studioImg}
              alt="Somia Studio"
              className="rounded-lg shadow-lg object-cover w-full h-[450px] max-w-xl"
            />
          </div>
        </div>
      </div>

      {/* Philosophy Section */}
      <section className="px-20 py-12">
        <h2 className="text-6xl font-semibold text-gray-800 mb-6 font-sans text-center mt-40">Philosophy</h2>
        <h3 className="text-4xl font-semibold text-gray-800 mb-12 font-sans text-center">What we believe</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-40">
          <div>
            <h4 className="text-2xl font-semibold text-gray-800 mb-4 font-sans">
              "Design for everybody is design for nobody"
            </h4>
            <p className="text-lg text-gray-800 font-light font-sans">
              We acknowledged that everybody is unique in their own ways, differentiating their needs with everyone else. Responding to the particular needs and characteristics of each of our customers, we approach every project to meet every exceptional necessity of every customer.
            </p>
          </div>
          <div>
            <h4 className="text-2xl font-semibold text-gray-800 mb-4 font-sans">
              "Understanding the business, customer, and technology"
            </h4>
            <p className="text-lg text-gray-800 font-light font-sans">
              We believe the foundation of a great design is in the depth understanding of the business, the target customers, and the knowledge and appreciation of technology. Collaborating those three in our design will result in an innovation which is meaningful, feasible, and profitable.
            </p>
          </div>
          <div>
            <h4 className="text-2xl font-semibold text-gray-800 mb-4 font-sans">
              “Designing for the experiences”
            </h4>
            <p className="text-lg text-gray-800 font-light font-sans">
              We don't create a pretty design. We create a creative and imaginative design to be an innovation which delivers a design with great experiences. Thus, each design tells a story, where not only it is answering the design problems, but also overflowing the users with emotions.
            </p>
          </div>
        </div>
      </section>

      {/* Who's Behind Somia Section */}
      <section id="dark-section" className="w-full bg-gray-800 py-24 px-4 flex flex-col items-center justify-center">
        <h2 className="text-6xl font-bold text-white text-center mb-8 font-sans">
          Who’s Behind Somia
        </h2>
        <p className="max-w-3xl text-2xl text-white text-center font-sans font-light mb-32">
          The Somia Design team is made of a bunch of young designers who are highly passionate, visionary, and unique design taste. The leaders have more than 20 years of experience in architectural and interior design, with extensive technical experience in construction. This combination brings freshness in design perspectives, with maximum quality of design outputs.
        </p>
        {/* Tim Inti Section */}
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 bg-gray-600 rounded-full mb-4 flex items-center justify-center overflow-hidden">
              <img
                src={studioImg}
                alt="Agung Aditya"
                className="object-cover w-full h-full"
              />
            </div>
            <h4 className="text-xl font-semibold text-white mb-2 font-sans">Agung Aditya</h4>
            <p className="text-white text-center font-light">Senior Architect<br />Specializes in residential and hospitality projects, with a keen eye for detail and innovative solutions.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 bg-gray-600 rounded-full mb-4 flex items-center justify-center overflow-hidden">
              <img
                src={studioImg}
                alt="Rina Sari"
                className="object-cover w-full h-full"
              />
            </div>
            <h4 className="text-xl font-semibold text-white mb-2 font-sans">Rina Sari</h4>
            <p className="text-white text-center font-light">Interior Designer<br />Expert in creating warm, functional, and aesthetic spaces tailored to client needs.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 bg-gray-600 rounded-full mb-4 flex items-center justify-center overflow-hidden">
              <img
                src={studioImg}
                alt="Dewi Putri"
                className="object-cover w-full h-full"
              />
            </div>
            <h4 className="text-xl font-semibold text-white mb-2 font-sans">Dewi Putri</h4>
            <p className="text-white text-center font-light">Project Manager<br />Ensures every project runs smoothly, on time, and meets the highest standards of quality.</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <div className="w-full bg-[#FCF8E3] flex flex-col items-center justify-center py-32 px-4">
        <h2 className="text-5xl font-semibold text-gray-800 text-center mb-6">
          Want to start a new project?
        </h2>
        <p className="max-w-3xl text-2xl text-gray-700 text-center mb-12">
          Want to know more how things work? Feel free to contact us.
        </p>
        <Link
          to="/contact"
          className="bg-gray-800 text-white text-xl font-medium px-12 py-6 rounded-2xl hover:bg-gray-700 transition"
        >
          Contact Us
        </Link>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default About;