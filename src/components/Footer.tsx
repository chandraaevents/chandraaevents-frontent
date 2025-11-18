import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import logo from '../media/chandraaeventsflogo.svg';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-t from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Logo & About */}
          <div className="space-y-4">
            <img src={logo} alt="Chandraa Events Logo" className="h-20 mb-2" />
            <p className="text-gray-300 leading-relaxed">
              We craft memorable events with attention to every detail, ensuring a seamless and unforgettable experience.
            </p>
            <div className="flex space-x-3 mt-3">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  aria-label={`Visit our ${Icon.name} page`}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-700 hover:bg-green-500 transition-colors duration-300 shadow-md"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold mb-4 text-green-400">Quick Links</h4>
            <ul className="space-y-2">
              {['home', 'services', 'process', 'gallery'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item)}
                    className="text-gray-300 hover:text-green-400 transition-colors capitalize font-medium"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold mb-4 text-green-400">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              {['Corporate Events', 'Wedding Events', 'Exhibitions', 'Conferences'].map((service) => (
                <li
                  key={service}
                  className="hover:text-green-400 transition-colors cursor-pointer font-medium"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Map */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold mb-4 text-green-400">Our Location</h4>
            <div className="w-full h-48 rounded-lg overflow-hidden shadow-lg border border-gray-700">
              <iframe
                title="Chandraa Events Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31275.582128451574!2d76.9587443!3d11.0233938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba858f9f5792dc3%3A0x28fc74dad174d92a!2sOld%20No%3A20%2C%20New%20No%3A11%2C%201st%20Street%2C%20Sivananda%20Colony%2C%20Tatabad%2C%20Coimbatore%2C%20Tamil%20Nadu%20641012!5e0!3m2!1sen!2sin!4v1617573982866!5m2!1sen!2sin"
              width="100%"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="border-t border-gray-700 pt-8 flex flex-col items-center gap-4">
          <p className="text-gray-400 text-sm text-center">
            © 2024 Chandraa Events. All rights reserved.
          </p>
          <div className="flex flex-col items-center gap-2 text-sm">
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors font-medium">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors font-medium">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors font-medium">Cookie Policy</a>
            </div>
            <div className="text-gray-500 text-sm text-center">
              Powered by{' '}
              <a
                href="https://mediaweb6.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-400 transition-colors font-semibold"
              >
                Media Web 6
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
