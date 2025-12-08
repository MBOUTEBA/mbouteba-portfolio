import React from 'react';

export default function TechnicalWatch() {
  const watchCategories = [
    {
      id: 'cybersecurity',
      title: 'Cybersécurité',
      description: 'Suivi des dernières menaces, vulnérabilités et bonnes pratiques en matière de sécurité informatique.',
      tools: ['Google Alertes', 'Cert-FR', 'ZATAZ']
    },
    {
      id: 'virtualization',
      title: 'Virtualisation et Cloud',
      description: 'Surveillance des évolutions technologiques en virtualisation, containerisation et services cloud.',
      tools: ['Google Alertes', 'IT-Connect', 'Reddit r/sysadmin']
    }
  ];

  return (
    <section id="technicalwatch" className="bg-gray-50 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div id="technicalwatch_header_container" className="mb-12">
          <h2 id="technicalwatch_title" className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Veilles Technologiques
          </h2>
          <div id="technicalwatch_title_accent" className="w-20 h-1 bg-purple-600 rounded"></div>
          <p id="technicalwatch_subtitle" className="text-lg text-gray-700 mt-4">
            Suivi constant des évolutions technologiques et des tendances du secteur IT
          </p>
        </div>

        <div id="technicalwatch_grid_container" className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {watchCategories.map((category, index) => (
            <div
              key={index}
              id={`technicalwatch_card_${category.id}`}
              className="card bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div id={`technicalwatch_icon_${category.id}`} className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <span id={`technicalwatch_icon_text_${category.id}`} className="text-white text-xl font-bold">
                  {category.title.charAt(0)}
                </span>
              </div>

              <h3 id={`technicalwatch_category_title_${category.id}`} className="text-2xl font-bold text-gray-900 mb-3">
                {category.title}
              </h3>

              <p id={`technicalwatch_category_description_${category.id}`} className="text-gray-700 mb-6 leading-relaxed">
                {category.description}
              </p>

              <div id={`technicalwatch_tools_container_${category.id}`}>
                <p id={`technicalwatch_tools_label_${category.id}`} className="font-semibold text-gray-900 mb-3">
                  Outils et sources :
                </p>
                <ul id={`technicalwatch_tools_list_${category.id}`} className="space-y-2">
                  {category.tools.map((tool, toolIndex) => (
                    <li
                      key={toolIndex}
                      id={`technicalwatch_tool_${category.id}_${toolIndex}`}
                      className="flex items-center text-gray-700"
                    >
                      <span id={`technicalwatch_tool_dot_${category.id}_${toolIndex}`} className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div id="technicalwatch_cta_container" className="text-center">
          <a
            id="technicalwatch_learn_more_button"
            href="https://marwane-bouteba-portfolio.netlify.app/veille"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Consulter mes veilles technologiques
          </a>
        </div>
      </div>
    </section>
  );
}