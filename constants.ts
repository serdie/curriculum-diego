import { ResumeData } from './types';

export const RESUME_DATA_ES: ResumeData = {
  profile: {
    name: "Diego Gómez Marín",
    title: "Senior AI Engineer & Desarrollador Full-Stack",
    email: "dgmarin@diemy.es",
    phone: "+34 619 969 792",
    location: "Torrijos, Toledo, España (Remoto)",
    web: "http://www.diegogmarin.com",
    summary: "Profesional senior (45 años) con perfil híbrido Ingeniería-Psicología. Experto en Inteligencia Artificial (LLMs, RAG, Agentes), Desarrollo Full-Stack y Hardware/Robótica. Fundador de múltiples startups tecnológicas y formador certificado. Trayectoria sólida desde el Ministerio de Defensa hasta el desarrollo de arquitecturas cloud modernas.",
  },
  experience: [
    {
      role: "Founder & CEO (SaaS AI)",
      company: "Draiton.es / Zeinte.com",
      period: "2023 - Presente",
      description: "Arquitectura y desarrollo de plataformas SaaS con IA avanzada (Gestión Empresarial y EdTech).",
      achievements: [
        "Implementación de arquitecturas RAG escalables con Next.js y bases vectoriales (Pinecone/Weaviate).",
        "Desarrollo de agentes autónomos con GPT-4 y Claude para automatización de procesos.",
        "Integración full-stack: Stripe, Firebase, Cloud Functions, Docker y CI/CD."
      ],
      stack: ["Next.js", "Python", "LangChain", "OpenAI", "Vector DBs", "Docker"]
    },
    {
      role: "Formador y Consultor de IA",
      company: "Cámara de Comercio Toledo / EOI",
      period: "2015 - Presente",
      description: "Consultoría estratégica y formación técnica en IA, Transformación Digital y Emprendimiento.",
      achievements: [
        "Diseño de itinerarios formativos en IA Generativa y LLMs.",
        "Mentor homologado para startups y proyectos I+D+i.",
        "Asesoramiento a PYMES en adopción tecnológica."
      ]
    },
    {
      role: "CEO & Fundador",
      company: "RascomRas / Search and Make S.L.",
      period: "2012 - Presente",
      description: "Empresas especializadas en Impresión 3D, Fabricación Digital e I+D tecnológico.",
      achievements: [
        "Investigación y desarrollo en nuevas tecnologías (IoT, Robótica).",
        "Gestión empresarial y dirección de equipos técnicos.",
        "Director del centro MIT FabLab Toledo."
      ],
      stack: ["Impresión 3D", "Robótica", "IoT", "Gestión"]
    },
    {
      role: "Consultor Técnico & Developer",
      company: "Proyectos para Google / Adobe / PWC",
      period: "Histórico",
      description: "Colaboraciones de alto nivel en desarrollo y consultoría estratégica.",
      achievements: [
        "Desarrollo y optimización para clientes PYME (Google).",
        "Testing y programación de nuevos productos (Adobe).",
        "Consultoría especializada para clientes en Castilla-La Mancha y Madrid (PWC)."
      ]
    },
    {
      role: "Ingeniero de Transmisiones / Jefe de Sección",
      company: "Ministerio de Defensa (Ejército de Tierra)",
      period: "2000 - 2007",
      description: "Ingeniería de telecomunicaciones y seguridad de alto nivel.",
      achievements: [
        "Jefe de Sección Cuartel General y Policía Militar.",
        "Protección de Altos Mandos.",
        "Condecorado con la Cruz al Mérito Militar con Distintivo Blanco."
      ]
    }
  ],
  education: [
    {
      degree: "Ingeniería en Tecnologías Industriales (En curso)",
      institution: "UNED"
    },
    {
      degree: "Master en Fabricación Digital",
      institution: "MIT FabLab International (Massachusetts Institute of Technology)"
    },
    {
      degree: "Master en Prototipado Industrial",
      institution: "Fundació CIM (Univ. Politécnica de Cataluña)"
    },
    {
      degree: "Licenciado en Psicología",
      institution: "UNED España"
    }
  ],
  skills: [
    {
      category: "IA & Data Science",
      items: ["Python", "LLMs (Gemini, GPT-4, Qwen, Llama)", "RAG Architectures", "LangChain/LlamaIndex", "Vector DBs", "Fine-tuning"]
    },
    {
      category: "Full-Stack & DBs",
      items: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "MongoDB", "MySQL/MariaDB", "PostgreSQL", "Firebase"]
    },
    {
      category: "Ingeniería & 3D",
      items: ["Unreal Engine", "Blender", "Robótica (Arduino, RPi)", "Impresión 3D", "SolidWorks", "AutoCAD"]
    }
  ],
  certifications: [
    "Cruz al Mérito Militar con Distintivo Blanco",
    "Premio Nacional Cámaras de Comercio",
    "Certificación Google Partners",
    "Formador Homologado (EOI, Cámara Comercio)",
    "Publicaciones Científicas en Revista Repetier"
  ]
};

export const RESUME_DATA_EN: ResumeData = {
  profile: {
    name: "Diego Gómez Marín",
    title: "Senior AI Engineer & Full-Stack Developer",
    email: "dgmarin@diemy.es",
    phone: "+34 619 969 792",
    location: "Torrijos, Spain (Remote)",
    web: "http://www.diegogmarin.com",
    summary: "Senior professional (45 y.o.) with a hybrid Engineering-Psychology profile. Expert in Artificial Intelligence (LLMs, RAG, Agents), Full-Stack Development, and Hardware/Robotics. Founder of multiple tech startups and certified instructor. Solid track record from the Ministry of Defense to modern cloud architectures.",
  },
  experience: [
    {
      role: "Founder & CEO (SaaS AI)",
      company: "Draiton.es / Zeinte.com",
      period: "2023 - Present",
      description: "Architecture and development of advanced AI SaaS platforms (Business Mgmt & EdTech).",
      achievements: [
        "Implementation of scalable RAG architectures with Next.js and vector DBs.",
        "Development of autonomous agents with GPT-4 and Claude.",
        "Full-stack integration: Stripe, Firebase, Docker, CI/CD."
      ],
      stack: ["Next.js", "Python", "LangChain", "OpenAI", "Vector DBs", "Docker"]
    },
    {
      role: "AI Instructor & Consultant",
      company: "Toledo Chamber of Commerce / EOI",
      period: "2015 - Present",
      description: "Strategic consulting and technical training in AI and Digital Transformation.",
      achievements: [
        "Designing training paths in Generative AI and LLMs.",
        "Certified mentor for startups and R&D projects.",
        "Advising SMEs on tech adoption."
      ]
    },
    {
      role: "CEO & Founder",
      company: "RascomRas / Search and Make S.L.",
      period: "2012 - Present",
      description: "Companies specializing in 3D Printing, Digital Fabrication, and R&D.",
      achievements: [
        "R&D in new technologies (IoT, Robotics).",
        "Business management and technical team leadership.",
        "Director of the MIT FabLab Toledo center."
      ],
      stack: ["3D Printing", "Robotics", "IoT", "Management"]
    },
    {
      role: "Technical Consultant & Developer",
      company: "Projects for Google / Adobe / PWC",
      period: "Historical",
      description: "High-level collaborations in development and strategic consulting.",
      achievements: [
        "Development and optimization for SME clients (Google).",
        "Testing and programming of new products (Adobe).",
        "Specialized consulting for clients in Spain (PWC)."
      ]
    },
    {
      role: "Transmission Engineer / Section Chief",
      company: "Ministry of Defense (Spanish Army)",
      period: "2000 - 2007",
      description: "Telecommunications engineering and high-level security.",
      achievements: [
        "Headquarters Section Chief and Military Police.",
        "High Command Protection.",
        "Awarded the Cross of Military Merit with White Decoration."
      ]
    }
  ],
  education: [
    {
      degree: "Industrial Technologies Engineering (Ongoing)",
      institution: "UNED"
    },
    {
      degree: "Master in Digital Fabrication",
      institution: "MIT FabLab International"
    },
    {
      degree: "Master in Industrial Prototyping",
      institution: "Fundació CIM (UPC)"
    },
    {
      degree: "Degree in Psychology",
      institution: "UNED Spain"
    }
  ],
  skills: [
    {
      category: "AI & Data Science",
      items: ["Python", "LLMs (Gemini, GPT-4, Qwen, Llama)", "RAG Architectures", "LangChain", "Vector DBs", "Fine-tuning"]
    },
    {
      category: "Full-Stack & DBs",
      items: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "MongoDB", "MySQL/MariaDB", "PostgreSQL", "Firebase"]
    },
    {
      category: "Engineering & 3D",
      items: ["Unreal Engine", "Blender", "Robotics (Arduino, RPi)", "3D Printing", "SolidWorks", "AutoCAD"]
    }
  ],
  certifications: [
    "Cross of Military Merit (White Decoration)",
    "National Chamber of Commerce Award",
    "Google Partners Certification",
    "Certified Trainer (EOI)",
    "Scientific Publications in Repetier Journal"
  ]
};

export const UI_TEXT = {
  es: {
    nav: { experience: "Experiencia", skills: "Habilidades", contact: "Contacto", chat: "Habla con mi IA" },
    sections: {
      about: "Sobre mí",
      experience: "Trayectoria Profesional",
      skills: "Competencias Técnicas",
      education: "Formación Académica",
      contact: "Contactar"
    },
    chat: {
      title: "Asistente Virtual de Diego",
      placeholder: "Pregunta sobre mi experiencia en RAG o gestión...",
      welcome: "Hola. Soy el asistente IA de Diego. Conozco su trayectoria de 20+ años en tecnología, desde el Ministerio de Defensa hasta sus últimas startups de IA. ¿En qué puedo ayudarte?",
      disclaimer: "Impulsado por Gemini. Respuestas basadas en el CV extendido."
    }
  },
  en: {
    nav: { experience: "Experience", skills: "Skills", contact: "Contact", chat: "Chat with AI" },
    sections: {
      about: "About Me",
      experience: "Professional Trajectory",
      skills: "Technical Competencies",
      education: "Academic Background",
      contact: "Contact"
    },
    chat: {
      title: "Diego's Virtual Assistant",
      placeholder: "Ask about RAG experience or management...",
      welcome: "Hello. I am Diego's AI assistant. I know his 20+ year tech career, from the Ministry of Defense to his latest AI startups. How can I help?",
      disclaimer: "Powered by Gemini. Answers based on extended CV."
    }
  }
};