{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://[your-portfolio-url]/#website",
      "url": "https://[your-portfolio-url]/",
      "name": "Professional Portfolio - BTS SIO SISR Student",
      "description": "Professional portfolio website for a BTS SIO SISR student specializing in systems, networks, and cybersecurity, showcasing technical skills, projects, and professional experience.",
      "publisher": {
        "@id": "https://[your-portfolio-url]/#person"
      },
      "inLanguage": ["en", "fr"],
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://[your-portfolio-url]/?s={search_term_string}"
        },
        "queryInput": "required name=search_term_string"
      }
    },
    {
      "@type": "Person",
      "@id": "https://[your-portfolio-url]/#person",
      "name": "IT Professional (BTS SIO SISR)",
      "jobTitle": "BTS SIO SISR Student | Systems, Networks & Cybersecurity Specialist",
      "url": "https://[your-portfolio-url]/",
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": "BTS SIO SISR Program",
        "url": "https://www.onisep.fr/Ressources/Univers-Formation/Formations/Post-bac/BTS-Services-informatiques-aux-organisations-option-solutions-d-infrastructure-systemes-et-reseaux-SISR"
      },
      "hasOccupation": {
        "@type": "Occupation",
        "name": "IT Systems and Network Administrator",
        "description": "Specializing in the administration and security of IT systems and networks, with a focus on practical implementation, problem-solving, and continuous technical watch.",
        "skills": [
          "Systems Administration",
          "Network Engineering",
          "Cybersecurity",
          "IT Infrastructure Management",
          "Active Directory",
          "Virtualization (VMware, Hyper-V)",
          "Linux Server Administration",
          "Windows Server Administration",
          "Network Protocols (TCP/IP, DNS, DHCP, OSPF)",
          "Firewall Configuration (pfSense, iptables)",
          "Vulnerability Assessment",
          "IT Project Management",
          "Technical Watch",
          "Python Scripting",
          "Bash Scripting"
        ]
      },
      "knowsAbout": [
        "Systems Administration",
        "Network Engineering",
        "Cybersecurity",
        "IT Infrastructure",
        "Cloud Computing",
        "Virtualization",
        "Information Security",
        "Data Protection",
        "Network Security",
        "Server Management",
        "DevOps Principles"
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://[your-portfolio-url]/#webpage",
        "url": "https://[your-portfolio-url]/",
        "name": "Professional Portfolio - BTS SIO SISR Student",
        "description": "Professional portfolio website for a BTS SIO SISR student specializing in systems, networks, and cybersecurity, showcasing technical skills, projects, and professional experience."
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "professional inquiries",
        "email": "contact@[your-portfolio-url]",
        "url": "https://[your-portfolio-url]/contact"
      }
    },
    {
      "@type": "CollectionPage",
      "@id": "https://[your-portfolio-url]/projects#collectionpage",
      "url": "https://[your-portfolio-url]/projects",
      "name": "Projects - BTS SIO SISR Student Portfolio",
      "description": "Showcase of technical projects in systems, networks, and cybersecurity undertaken by the BTS SIO SISR student, demonstrating practical skills and problem-solving abilities.",
      "isPartOf": {
        "@id": "https://[your-portfolio-url]/#website"
      },
      "about": {
        "@id": "https://[your-portfolio-url]/#person"
      }
    },
    {
      "@type": "CollectionPage",
      "@id": "https://[your-portfolio-url]/technicalwatch#collectionpage",
      "url": "https://[your-portfolio-url]/technicalwatch",
      "name": "Technical Watch - BTS SIO SISR Student Portfolio",
      "description": "Insights and analyses on emerging technologies, industry trends, and cybersecurity developments by the BTS SIO SISR student, reflecting a commitment to continuous learning.",
      "isPartOf": {
        "@id": "https://[your-portfolio-url]/#website"
      },
      "about": {
        "@id": "https://[your-portfolio-url]/#person"
      }
    }
    // Placeholder for individual project or technical watch articles.
    // If specific content is available, uncomment and populate these structures.
    /*
    ,
    {
      "@type": "CreativeWork",
      "@id": "https://[your-portfolio-url]/projects/secure-network-deployment#creativework",
      "name": "Project: Secure Network Infrastructure Deployment",
      "description": "Detailed case study on designing and implementing a secure network infrastructure for a small business, including firewall configuration, VLAN segmentation, and VPN setup.",
      "url": "https://[your-portfolio-url]/projects/secure-network-deployment",
      "author": {
        "@id": "https://[your-portfolio-url]/#person"
      },
      "keywords": ["network design", "firewall", "VLAN", "VPN", "network security", "IT project", "Cisco", "pfSense"],
      "isPartOf": {
        "@id": "https://[your-portfolio-url]/projects#collectionpage"
      },
      "dateCreated": "YYYY-MM-DD"
    },
    {
      "@type": "Article",
      "@id": "https://[your-portfolio-url]/technicalwatch/zero-trust-architecture-analysis#article",
      "name": "Technical Watch: Analysis of Zero Trust Architecture Principles",
      "description": "An in-depth article discussing the core principles of Zero Trust Architecture, its benefits, implementation challenges, and relevance in modern cybersecurity strategies.",
      "url": "https://[your-portfolio-url]/technicalwatch/zero-trust-architecture-analysis",
      "author": {
        "@id": "https://[your-portfolio-url]/#person"
      },
      "keywords": ["cybersecurity", "Zero Trust", "network security", "information security", "IT trends"],
      "isPartOf": {
        "@id": "https://[your-portfolio-url]/technicalwatch#collectionpage"
      },
      "datePublished": "YYYY-MM-DD"
    }
    */
  ]
}