import { Menu, X, Home, Calendar, Settings, Image, Mail } from 'lucide-react';
import { useState } from 'react';
import logo from '../media/chandraaeventsflogo.svg';

interface HeaderProps {
  scrolled: boolean;
}

export default function Header({ scrolled }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { name: 'home', icon: Home },
    { name: 'services', icon: Calendar },
    { name: 'process', icon: Settings },
    { name: 'gallery', icon: Image },
    { name: 'contact', icon: Mail }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg h-28' : 'bg-transparent h-32'
      }`}
    >
      <div className="container mx-auto px-8 lg:px-16 flex items-center justify-between h-full">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Chandraa Events Logo"
            className="h-30 w-30 object-contain"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.name)}
                className={`flex items-center space-x-2 capitalize text-high font-medium transition-colors duration-300 hover:text-green-800 ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </button>
            );
          })}

          <button
            onClick={() => scrollToSection('contact')}
            className="bg-green-800 text-white px-6 py-2.5 rounded-full font-medium hover:bg-amber-700 transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            Book Your Event
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden ${scrolled ? 'text-gray-700' : 'text-white'}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg mt-4 py-4 animate-fade-in">
          <nav className="flex flex-col space-y-4 px-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.name)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-amber-600 transition-colors text-left py-2"
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </button>
              );
            })}
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-green-800 text-white px-6 py-2.5 rounded-full font-medium hover:bg-amber-700 transition-all"
            >
              Book Your Event
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
