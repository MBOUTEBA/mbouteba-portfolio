import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div id="hero_content_container" className="space-y-8">
            <div id="hero_title_wrapper">
              <h1 id="hero_main_title" className="text-4xl lg:text-5xl font-bold text-white mb-4">
                BOUTEBA Marwane
              </h1>
              <p id="hero_subtitle" className="text-xl lg:text-2xl text-gray-300 font-medium">
                Étudiant en BTS SIO option SISR
              </p>
            </div>

            <p id="hero_description" className="text-lg text-gray-200 leading-relaxed">
              Passionné par les systèmes, réseaux et la cybersécurité. Spécialisé dans l'infrastructure IT, la virtualisation et la sécurité des réseaux d'entreprise.
            </p>

            <div id="hero_cta_container" className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                id="hero_cv_button"
                href="https://marwane-bouteba-portfolio.netlify.app/documents/Marwane%20BOUTEBA%20-%20Technicien%20Informatique.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center"
              >
                Télécharger mon CV
              </a>
              <a
                id="hero_synthesis_button"
                href="https://marwane-bouteba-portfolio.netlify.app/documents/Tableau%20de%20synth%C3%A8se%20Marwane%20BOUTEBA.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-center"
              >
                Fiche de synthèse
              </a>
            </div>
          </div>

          <div id="hero_image_container" className="hidden lg:block">
            <img
              id="hero_image"
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
              alt="Infrastructure IT et cybersécurité"
              className="rounded-lg shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}