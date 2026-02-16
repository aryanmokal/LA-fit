
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Facilities', href: '#features' },
    { name: 'Outdoor', href: '#outdoors' },
    { name: 'Sessions', href: '#sessions' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Mimicking LA FIT Branding */}
          <div className="flex items-center space-x-2">
            <div className="bg-red-600 p-2 rounded-sm transform -skew-x-12">
               <span className="text-white font-black text-2xl italic tracking-tighter">LA</span>
            </div>
            <span className={`font-black text-2xl tracking-tighter italic ${isScrolled ? 'text-black' : 'text-white'}`}>FIT</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-bold uppercase tracking-widest hover:text-red-600 transition-colors ${isScrolled ? 'text-black' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-red-600 text-white px-6 py-2 rounded-none font-bold text-sm uppercase tracking-widest hover:bg-black transition-all">
              Join Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={isScrolled ? 'text-black' : 'text-white'}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-bold text-black border-b border-gray-50 hover:bg-red-50"
              >
                {link.name}
              </a>
            ))}
            <button className="w-full mt-4 bg-red-600 text-white py-4 font-bold uppercase tracking-widest">
              Join LA FIT
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
