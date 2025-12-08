import React from 'react';

export default function Skills() {
  const skillCategories = [
    {
      id: 'networks',
      title: 'Réseaux',
      skills: ['TCP/IP', 'VLAN', 'DHCP', 'DNS', 'Wi-Fi Enterprise', 'Cisco', 'Unifi', 'Fortinet', 'pfSense']
    },
    {
      id: 'security',
      title: 'Sécurité',
      skills: ['Firewall', 'Cryptage', 'Veille sécurité', 'Bonnes pratiques', 'Audit de sécurité']
    },
    {
      id: 'virtualization',
      title: 'Virtualisation',
      skills: ['VMware ESXi', 'Docker', 'Hyper-V', 'Proxmox']
    },
    {
      id: 'systems',
      title: 'Systèmes',
      skills: ['Windows Server', 'Active Directory', 'PowerShell', 'Linux Debian', 'Kali Linux', 'Linux Mint']
    }
  ];

  return (
    <section id="skills" className="bg-gray-50 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div id="skills_header_container" className="mb-12">
          <h2 id="skills_title" className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Compétences Techniques
          </h2>
          <div id="skills_title_accent" className="w-20 h-1 bg-purple-600 rounded"></div>
        </div>

        <div id="skills_grid_container" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              id={`skills_category_${category.id}`}
              className="card bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 id={`skills_category_title_${category.id}`} className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span id={`skills_category_icon_${category.id}`} className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  {category.title.charAt(0)}
                </span>
                {category.title}
              </h3>

              <div id={`skills_category_list_${category.id}`} className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    id={`skills_item_${category.id}_${skillIndex}`}
                    className="flex items-center"
                  >
                    <span id={`skills_item_dot_${category.id}_${skillIndex}`} className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                    <span id={`skills_item_text_${category.id}_${skillIndex}`} className="text-gray-700 font-medium">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}