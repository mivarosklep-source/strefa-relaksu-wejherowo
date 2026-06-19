import contactData from "../../content/contact.json";
import { useState, useEffect } from 'react';
import { Menu, X, Phone, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Strona główna' },
    { href: '#uslugi', label: 'Usługi' },
    { href: '#cennik', label: 'Cennik' },
    { href: '#opinie', label: 'Opinie' },
    { href: '#zespol', label: 'Zespół' },
    { href: '#kontakt', label: 'Kontakt' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg shadow-black/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
              scrolled 
                ? 'bg-gradient-to-br from-primary-600 to-accent-500' 
                : 'bg-white/20 backdrop-blur-sm'
            }`}>
              <Sparkles className={`w-5 h-5 ${scrolled ? 'text-white' : 'text-white'}`} />
            </div>
            <div>
              <span className={`font-display text-lg font-bold tracking-tight transition-colors duration-300 ${
                scrolled ? 'text-primary-800' : 'text-white'
              }`}>
                Strefa Relaksu
              </span>
              <span className={`hidden sm:block text-xs tracking-wider transition-colors duration-300 ${
                scrolled ? 'text-primary-500' : 'text-white/70'
              }`}>
                Hanna Bemke
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  scrolled
                    ? 'text-gray-600 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Phone */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${contactData.phone}`}
              className={`flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                scrolled ? 'text-gray-600 hover:text-primary-700' : 'text-white/80 hover:text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              {contactData.phone_display}
            </a>
            <a
              href="https://booksy.com/pl-pl/136575_strefa-relaksu-hanna-bemke_salon-kosmetyczny_22001_wejherowo"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-500 text-white text-sm font-semibold rounded-full hover:from-primary-700 hover:to-primary-600 transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40"
            >
              Umów wizytę
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white/98 backdrop-blur-xl border-t border-gray-100 shadow-xl px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-gray-700 hover:text-primary-700 hover:bg-primary-50 rounded-xl text-sm font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-gray-100 space-y-2">
            <a
              href={`tel:${contactData.phone}`}
              className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:text-primary-700 text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              {contactData.phone_display}
            </a>
            <a
              href="https://booksy.com/pl-pl/136575_strefa-relaksu-hanna-bemke_salon-kosmetyczny_22001_wejherowo"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center px-4 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white text-sm font-semibold rounded-xl"
            >
              Umów wizytę
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
