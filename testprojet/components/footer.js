import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer_main_container" className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div id="footer_content_grid" className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div id="footer_about_section">
            <h3 id="footer_about_title" className="text-white font-bold text-lg mb-4">
              BOUTEBA Marwane
            </h3>
            <p id="footer_about_text" className="text-gray-400 leading-relaxed">
              Étudiant en BTS SIO SISR, spécialisé en infrastructure IT, réseaux et cybersécurité.
            </p>
          </div>

          <div id="footer_links_section">
            <h3 id="footer_links_title" className="text-white font-bold text-lg mb-4">
              Liens Rapides
            </h3>
            <ul id="footer_links_list" className="space-y-2">
              <li id="footer_link_1">
                <a
                  id="footer_link_home"
                  href="#home"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Accueil
                </a>
              </li>
              <li id="footer_link_2">
                <a
                  id="footer_link_about"
                  href="#about"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  À propos
                </a>
              </li>
              <li id="footer_link_3">
                <a
                  id="footer_link_skills"
                  href="#skills"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Compétences
                </a>
              </li>
              <li id="footer_link_4">
                <a
                  id="footer_link_projects"
                  href="#projects"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Projets
                </a>
              </li>
              <li id="footer_link_5">
                <a
                  id="footer_link_contact"
                  href="#contact"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div id="footer_social_section">
            <h3 id="footer_social_title" className="text-white font-bold text-lg mb-4">
              Suivez-moi
            </h3>
            <div id="footer_social_links" className="flex gap-4">
              <a
                id="footer_social_linkedin"
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white hover:bg-purple-700 transition-colors duration-300"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                id="footer_social_github"
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white hover:bg-purple-700 transition-colors duration-300"
                aria-label="GitHub"
              >
                gh
              </a>
              <a
                id="footer_social_twitter"
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white hover:bg-purple-700 transition-colors duration-300"
                aria-label="Twitter"
              >
                𝕏
              </a>
            </div>
          </div>
        </div>

        <div id="footer_divider" className="border-t border-gray-700 pt-8">
          <div id="footer_bottom_content" className="flex flex-col md:flex-row justify-between items-center">
            <p id="footer_copyright" className="text-gray-400 text-sm">
              © {currentYear} BOUTEBA Marwane. Tous droits réservés.
            </p>
            <div id="footer_legal_links" className="flex gap-6 mt-4 md:mt-0">
              <a
                id="footer_legal_privacy"
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm"
              >
                Politique de confidentialité
              </a>
              <a
                id="footer_legal_terms"
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm"
              >
                Conditions d'utilisation
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}