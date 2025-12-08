import React from 'react';

export default function Education() {
  const educationItems = [
    {
      id: 'bac',
      degree: 'Baccalauréat Général',
      period: '2018 - 2021',
      description: 'Formation générale avec spécialisation en mathématiques et sciences'
    },
    {
      id: 'licence',
      degree: 'Licence 1 Économie et Gestion',
      period: '2021 - 2023',
      description: 'Première année de licence en économie et gestion'
    },
    {
      id: 'bts',
      degree: 'BTS SIO SISR',
      period: 'Actuellement',
      description: 'BTS Services Informatiques aux Organisations - Option Solutions d\'Infrastructure, Systèmes et Réseaux'
    }
  ];

  const schoolExperience = [
    {
      id: 'elysees',
      school: 'Elysées Apprentissage',
      year: '1ère année',
      description: 'Formation en apprentissage avec focus sur les fondamentaux de l\'infrastructure IT'
    },
    {
      id: 'iaag',
      school: 'IAAG Paris 19ème',
      year: '2ème année',
      description: 'Poursuite de la formation avec approfondissement en sécurité et virtualisation'
    }
  ];

  return (
    <section id="education" className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div id="education_header_container" className="mb-12">
          <h2 id="education_title" className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Formation Académique
          </h2>
          <div id="education_title_accent" className="w-20 h-1 bg-purple-600 rounded"></div>
        </div>

        <div id="education_content_grid" className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div id="education_academic_container">
            <h3 id="education_academic_title" className="text-2xl font-bold text-gray-900 mb-8">
              Parcours Académique
            </h3>

            <div id="education_academic_list" className="space-y-6">
              {educationItems.map((item, index) => (
                <div
                  key={index}
                  id={`education_item_${item.id}`}
                  className="border-l-4 border-purple-600 pl-6 py-2"
                >
                  <h4 id={`education_item_degree_${item.id}`} className="text-lg font-bold text-gray-900">
                    {item.degree}
                  </h4>
                  <p id={`education_item_period_${item.id}`} className="text-purple-600 font-semibold text-sm mt-1">
                    {item.period}
                  </p>
                  <p id={`education_item_description_${item.id}`} className="text-gray-700 mt-2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div id="education_school_container">
            <h3 id="education_school_title" className="text-2xl font-bold text-gray-900 mb-8">
              Parcours BTS SIO SISR
            </h3>

            <div id="education_school_list" className="space-y-6">
              {schoolExperience.map((item, index) => (
                <div
                  key={index}
                  id={`education_school_item_${item.id}`}
                  className="card bg-gray-50 rounded-lg p-6 border-l-4 border-purple-600"
                >
                  <h4 id={`education_school_name_${item.id}`} className="text-lg font-bold text-gray-900">
                    {item.school}
                  </h4>
                  <p id={`education_school_year_${item.id}`} className="text-purple-600 font-semibold text-sm mt-1">
                    {item.year}
                  </p>
                  <p id={`education_school_description_${item.id}`} className="text-gray-700 mt-3">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}