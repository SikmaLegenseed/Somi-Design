import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import idan from "./assets/idan.png";

const Navbar = ({ menuOpen, setMenuOpen }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const darkSection = document.getElementById("dark-section");
      if (darkSection) {
        const rect = darkSection.getBoundingClientRect();
        // Jika bagian atas section sudah menyentuh/top viewport
        setIsDark(rect.top <= 64); // 64 = tinggi navbar (px)
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 bg-transparent backdrop-blur">
      <div className="flex items-center space-x-2 text-xl font-semibold">
        <img src={idan} alt="Logo" className="w-10 h-10" />
        <span className={isDark ? "text-white" : "text-black"}>
          Somia Design Studio
        </span>
      </div>
      <ul className={`hidden md:flex space-x-8 text-sm font-medium ${isDark ? "text-white" : "text-black"}`}>
        <li><Link to="/" className="hover:text-yellow-300 transition">Home</Link></li>
        <li><Link to="/about" className="hover:text-yellow-300 transition">About Us</Link></li>
        <li><Link to="/service" className="hover:text-yellow-300 transition">Services</Link></li>
        <li><Link to="/contact" className="hover:text-yellow-300 transition">Contact</Link></li>
      </ul>
      {/* Mobile menu */}
      {menuOpen && (
        <ul className={`absolute top-full left-0 w-full bg-[#353533] flex flex-col items-center py-6 space-y-4 text-white md:hidden z-40`}>
          <li><Link to="/" className="hover:text-yellow-300 transition" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/about" className="hover:text-yellow-300 transition" onClick={() => setMenuOpen(false)}>About Us</Link></li>
          <li><Link to="/service" className="hover:text-yellow-300 transition" onClick={() => setMenuOpen(false)}>Services</Link></li>
          <li><Link to="/contact" className="hover:text-yellow-300 transition" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        </ul>
      )}
      <button
        id="menu-toggle"
        className="md:hidden text-3xl text-yellow-400 focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>
    </nav>
  );
};

const App = () => (
  <div className="relative w-screen min-h-screen bg-[#FCF8E3] p-0 m-0">
  </div>
);

export default Navbar;