import React from 'react';

export default function About() {
  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div id="about_header_container" className="mb-12">
          <h2 id="about_title" className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            À propos de moi
          </h2>
          <div id="about_title_accent" className="w-20 h-1 bg-purple-600 rounded"></div>
        </div>

        <div id="about_content_grid" className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div id="about_text_container" className="space-y-6">
            <p id="about_intro_text" className="text-lg text-gray-700 leading-relaxed">
              Je suis un étudiant en BTS Services Informatiques aux Organisations (SIO), option Solutions d'Infrastructure, Systèmes et Réseaux (SISR). Ma passion pour l'informatique m'a poussé à me spécialiser dans les domaines critiques de l'infrastructure IT, de la virtualisation et de la cybersécurité.
            </p>

            <p id="about_experience_text" className="text-lg text-gray-700 leading-relaxed">
              Avec une formation solide en systèmes d'exploitation, réseaux informatiques et sécurité, je suis capable de concevoir, déployer et maintenir des infrastructures IT robustes et sécurisées pour les organisations.
            </p>

            <p id="about_passion_text" className="text-lg text-gray-700 leading-relaxed">
              Mon objectif est de devenir un expert en infrastructure IT et cybersécurité, capable de résoudre les défis complexes des environnements informatiques modernes.
            </p>

            <a
              id="about_learn_more_button"
              href="https://www.onisep.fr/ressources/univers-formation/formations/post-bac/bts-services-informatiques-aux-organisations-option-a-solutions-d-infrastructure-systemes-et-reseaux"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-block mt-4"
            >
              En savoir plus sur le BTS SIO SISR
            </a>
          </div>

          <div id="about_image_container" className="flex items-center justify-center">
            <img
              id="about_image"
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
              alt="Étudiant en informatique"
              className="rounded-lg shadow-lg w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}