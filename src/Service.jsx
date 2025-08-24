import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import idan from "./assets/idan.png";

const Service = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const services = [
    {
      title: "Architectural Design",
      image: idan,
      description: "Creating innovative and sustainable architectural solutions"
    },
    {
      title: "Interior Design",
      image: idan,
      description: "Transforming spaces with thoughtful interior design"
    },
    {
      title: "Landscape Design",
      image: idan,
      description: "Designing harmonious outdoor environments"
    },
    {
      title: "Masterplanning",
      image: idan,
      description: "Comprehensive planning for large-scale projects"
    }
  ];

  return (
    <div className="bg-cream min-h-screen">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      
      <main className="px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12 md:mb-16 py-10">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive architectural and design solutions tailored to your unique vision
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="prose prose-lg text-gray-700">
                <p className="mb-4">
                  At Somia Design Studio, we specialize in creating exceptional spaces 
                  that blend functionality with aesthetic excellence. Our comprehensive 
                  range of services is designed to bring your vision to life.
                </p>
                
                <p className="mb-4">
                  From residential havens to commercial landmarks, we approach each 
                  project with meticulous attention to detail and innovative design 
                  thinking that sets new standards in architecture.
                </p>
                
                <p>
                  Our collaborative process ensures that every space we create not only 
                  meets your practical needs but also inspires and elevates the human 
                  experience within it.
                </p>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <img
                src={idan}
                alt="Our Services"
                className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>

          {/* Services Grid */}
          <div className="mt-16 md:mt-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-8 md:mb-12">
              What We Offer
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {services.map((service, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="aspect-w-16 aspect-h-9 mb-4">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 md:mt-20 bg-gray-900 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Let's collaborate to create something extraordinary. Our team is ready 
              to bring your vision to life with innovative design solutions.
            </p>
            <button className="bg-cream text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors">
              Get In Touch
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Service;
