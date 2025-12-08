import React from 'react';

export default function Projects() {
  const projects = [
    {
      id: 'project1',
      title: 'Infrastructure pour appart hôtel',
      description: 'Conception et déploiement d\'une infrastructure IT complète pour un appart hôtel, incluant la gestion du réseau, la sécurité et la virtualisation des services.',
      image: 'https://marwane-bouteba-portfolio.netlify.app/images/Apparthotel.png',
      link: 'https://marwane-bouteba-portfolio.netlify.app/projet1.html',
      technologies: ['Cisco', 'VMware', 'Firewall', 'Active Directory']
    },
    {
      id: 'project2',
      title: 'Virtualisation',
      description: 'Projet de virtualisation d\'infrastructure IT utilisant les technologies VMware ESXi et Docker pour optimiser les ressources et améliorer la scalabilité.',
      image: 'https://marwane-bouteba-portfolio.netlify.app/images/virtualisation.jpg',
      link: 'https://marwane-bouteba-portfolio.netlify.app/virtualisation',
      technologies: ['VMware ESXi', 'Docker', 'Linux', 'Proxmox']
    }
  ];

  return (
    <section id="projects" className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div id="projects_header_container" className="mb-12">
          <h2 id="projects_title" className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Projets Réalisés
          </h2>
          <div id="projects_title_accent" className="w-20 h-1 bg-purple-600 rounded"></div>
        </div>

        <div id="projects_grid_container" className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              id={`projects_card_${project.id}`}
              className="card bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div id={`projects_image_container_${project.id}`} className="overflow-hidden h-64">
                <img
                  id={`projects_image_${project.id}`}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div id={`projects_content_${project.id}`} className="p-6">
                <h3 id={`projects_title_${project.id}`} className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>

                <p id={`projects_description_${project.id}`} className="text-gray-700 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div id={`projects_tech_container_${project.id}`} className="mb-6">
                  <p id={`projects_tech_label_${project.id}`} className="text-sm font-semibold text-gray-900 mb-2">
                    Technologies utilisées :
                  </p>
                  <div id={`projects_tech_list_${project.id}`} className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        id={`projects_tech_badge_${project.id}_${techIndex}`}
                        className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  id={`projects_link_${project.id}`}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-block"
                >
                  Voir le projet
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}