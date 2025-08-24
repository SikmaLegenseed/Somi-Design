import { FaFacebook, FaInstagram } from "react-icons/fa";

const Footer = () => (
  <footer className="w-full bg-[#FCF8E3] pt-24 pb-8">
    <hr className="border-gray-400 max-w-6xl mx-auto mb-8" />
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-4">
      <div className="flex items-center space-x-4 mb-4 md:mb-0">
        <span className="text-lg text-gray-700">Stay connected with us</span>
        <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-yellow-400 text-2xl">
          <FaFacebook />
        </a>
        <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-yellow-400 text-2xl">
          <FaInstagram />
        </a>
      </div>
      <span className="text-lg text-gray-700">
        Copyright © Somia Design 2024
      </span>
    </div>
  </footer>
);

export default Footer;