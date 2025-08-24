import React, { useState } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import idan from "./assets/idan.png";
import gugu from "./assets/gugu.png";
import Footer from "./Footer";

const sliderImages = [
  { src: gugu, title: "Sebali Boutique Hotel" },
  { src: idan, title: "Idan Lagi" },
];

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((current + 1) % sliderImages.length);
  const prevSlide = () => setCurrent((current - 1 + sliderImages.length) % sliderImages.length);

  return (
    <div className="relative w-screen min-h-screen bg-black p-0 m-0">
      {/* Navbar */}
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <div className="relative w-full h-[100vh] overflow-hidden z-10 flex items-center p-0 m-0">
        <div
          className="flex transition-transform duration-700 h-full w-full"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {sliderImages.map((img, idx) => (
            <div key={idx} className="min-w-full h-full flex-shrink-0 relative">
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute left-0 bottom-0 p-8 text-white text-3xl font-bold drop-shadow-lg">
                {img.title}
              </div>
            </div>
          ))}
        </div>

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 bg-yellow-400/80 hover:bg-yellow-400 rounded-full p-2 text-2xl z-20"
        >
          &#8592;
        </button>
        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 bg-yellow-400/80 hover:bg-yellow-400 rounded-full p-2 text-2xl z-20"
        >
          &#8594;
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {sliderImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-4 h-4 rounded-full ${idx === current ? "bg-white" : "bg-white/40"}`}
            />
          ))}
        </div>
      </div>

      {/* Description Section */}
      <div className="w-full bg-[#FCF8E3] flex flex-col items-center justify-center py-44 px-4">
        <h1 className="text-5xl font-semibold text-gray-800 text-center mb-6">
          Design for Everybody is Design for Nobody
        </h1>
        <p className="max-w-3xl text-xl text-gray-700 text-center">
          Somia Design Studio is a Bali-based boutique architecture studio. Somia’s projects are typically concentrated in private residences, resorts, hotels, and other estate type commissions. Each of our design aims to meet the unique needs of every customer, subsequently leading us to a remarkable design and at the same time is also responsibly contextual to the nature, cost efficient, and up to date to technology.
        </p>
      </div>

      {/* Selected Project Section */}
      <div className="w-full bg-[#FCF8E3] py-24 px-4">
        <h2 className="text-4xl font-semibold text-gray-800 mb-12 text-left max-w-6xl mx-auto">
          Selected Project
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Project 1 */}
          <a href="https://somiadesign.com/project/mojo-island-resort/" target="_blank" rel="noopener noreferrer" className="block">
            <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
              <img
                src={idan}
                alt="Mojo Island Resort"
                className="w-full h-80 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Mojo Island Resort</h3>
                <p className="text-lg text-gray-500">Hospitality</p>
              </div>
            </div>
          </a>
          {/* Project 2 */}
          <a href="https://somiadesign.com/project/talaud-resort/" target="_blank" rel="noopener noreferrer" className="block">
            <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
              <img
                src={gugu}
                alt="Talaud Resort"
                className="w-full h-80 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Talaud Resort</h3>
                <p className="text-lg text-gray-500">Hospitality</p>
              </div>
            </div>
          </a>
          {/* Project 3 */}
          <a href="https://somiadesign.com/project/mojo-island-resort/" target="_blank" rel="noopener noreferrer" className="block">
            <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
              <img
                src={idan}
                alt="Mojo Island Resort"
                className="w-full h-80 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Mojo Island Resort</h3>
                <p className="text-lg text-gray-500">Hospitality</p>
              </div>
            </div>
          </a>
          {/* Project 4 */}
          <a href="https://somiadesign.com/project/talaud-resort/" target="_blank" rel="noopener noreferrer" className="block">
            <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
              <img
                src={gugu}
                alt="Talaud Resort"
                className="w-full h-80 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Talaud Resort</h3>
                <p className="text-lg text-gray-500">Hospitality</p>
              </div>
            </div>
          </a>
        </div>
      </div>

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

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="absolute top-20 right-8 md:hidden px-6 py-4 space-y-2 text-sm font-medium text-white bg-black/80 border border-yellow-400 rounded-lg text-center z-40"
        >
          <Link to="/projects" className="block hover:text-yellow-300">Projects</Link>
          <Link to="/about" className="block hover:text-yellow-300">About Us</Link>
          <Link to="/contact" className="block hover:text-yellow-300">Contact</Link>
        </div>
      )}
      <Footer></Footer>
    </div>
  );
};

export default Home;