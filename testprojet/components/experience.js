import React from 'react';

export default function Experience() {
  return (
    <section id="experience" className="bg-gray-50 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div id="experience_header_container" className="mb-12">
          <h2 id="experience_title" className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Expérience Professionnelle
          </h2>
          <div id="experience_title_accent" className="w-20 h-1 bg-purple-600 rounded"></div>
        </div>

        <div id="experience_content_container" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div id="experience_text_container" className="space-y-6">
            <h3 id="experience_company_name" className="text-2xl font-bold text-gray-900">
              Loadz
            </h3>

            <p id="experience_company_description_1" className="text-lg text-gray-700 leading-relaxed">
              Loadz est une plateforme innovante de gestion d'infrastructure et de services informatiques. L'entreprise se spécialise dans la fourniture de solutions complètes pour l'optimisation des ressources IT.
            </p>

            <p id="experience_company_description_2" className="text-lg text-gray-700 leading-relaxed">
              Au sein de cette organisation, j'ai eu l'opportunité de travailler sur des projets d'infrastructure complexes, de virtualisation et de sécurité réseau, contribuant ainsi à ma formation pratique en tant que technicien IT.
            </p>

            <div id="experience_skills_list" className="space-y-3 mt-6">
              <p id="experience_skills_label" className="font-semibold text-gray-900">
                Compétences développées :
              </p>
              <ul id="experience_skills_items" className="space-y-2">
                <li id="experience_skill_1" className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                  Gestion d'infrastructure IT
                </li>
                <li id="experience_skill_2" className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                  Virtualisation et cloud computing
                </li>
                <li id="experience_skill_3" className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                  Sécurité réseau et firewall
                </li>
              </ul>
            </div>

            <a
              id="experience_learn_more_button"
              href="https://loadz.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-block mt-6"
            >
              En savoir plus sur Loadz
            </a>
          </div>

          <div id="experience_image_container" className="flex items-center justify-center">
            <img
              id="experience_company_image"
              src="https://marwane-bouteba-portfolio.netlify.app/images/Borne+telephone.png"
              alt="Infrastructure Loadz"
              className="rounded-lg shadow-lg w-full h-auto object-cover max-w-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}