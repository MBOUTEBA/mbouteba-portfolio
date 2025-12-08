import React, { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Accueil', id: 'home' },
    { label: 'Projets', id: 'projects' },
    { label: 'Veilles', id: 'technicalwatch' },
    { label: 'Compétences', id: 'skills' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <header id="header_main_container" className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div id="header_logo_container" className="flex items-center">
            <h1 id="header_logo_text" className="text-2xl font-bold text-gray-900">
              BOUTEBA
            </h1>
            <span id="header_logo_accent" className="text-2xl font-bold text-purple-600 ml-2">
              Marwane
            </span>
          </div>

          <button
            id="header_menu_toggle"
            className="lg:hidden flex flex-col gap-1.5 cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Open navigation menu"
          >
            <span id="header_menu_line_1" className="w-6 h-0.5 bg-gray-900 block"></span>
            <span id="header_menu_line_2" className="w-6 h-0.5 bg-gray-900 block"></span>
            <span id="header_menu_line_3" className="w-6 h-0.5 bg-gray-900 block"></span>
          </button>

          <nav
            id="header_nav_desktop"
            className="hidden lg:flex gap-8 items-center"
          >
            {navLinks.map((link, index) => (
              <button
                key={index}
                id={`header_nav_link_${index}`}
                onClick={() => handleNavClick(link.id)}
                className="text-gray-900 font-medium hover:text-purple-600 transition-colors duration-300 cursor-pointer bg-none border-none p-0"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {isMenuOpen && (
          <nav id="header_nav_mobile" className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <div id="header_mobile_menu_container" className="flex flex-col gap-4 mt-4">
              {navLinks.map((link, index) => (
                <button
                  key={index}
                  id={`header_mobile_nav_link_${index}`}
                  onClick={() => handleNavClick(link.id)}
                  className="text-gray-900 font-medium hover:text-purple-600 transition-colors duration-300 text-left cursor-pointer bg-none border-none p-0"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}