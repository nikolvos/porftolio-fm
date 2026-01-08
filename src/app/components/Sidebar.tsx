import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo / Name */}
        <div className="text-2xl font-bold text-orange-500">Your Name</div>

        {/* Hamburger Button (mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 uppercase text-sm tracking-wider">
          <button
            onClick={() => scrollToSection("about")}
            className="hover:text-orange-500 transition-colors"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("demo")}
            className="hover:text-orange-500 transition-colors"
          >
            Interactive Demo
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="hover:text-orange-500 transition-colors"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="hover:text-orange-500 transition-colors"
          >
            Contact
          </button>
        </nav>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden bg-black border-t border-zinc-800">
          <div className="flex flex-col space-y-3 px-6 py-4">
            <button
              onClick={() => scrollToSection("about")}
              className="text-left hover:text-orange-500 transition-colors uppercase text-sm tracking-wider"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("demo")}
              className="text-left hover:text-orange-500 transition-colors uppercase text-sm tracking-wider"
            >
              Interactive Demo
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-left hover:text-orange-500 transition-colors uppercase text-sm tracking-wider"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-left hover:text-orange-500 transition-colors uppercase text-sm tracking-wider"
            >
              Contact
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
