// Spanish texts. The English ones live in en.ts (same structure).
export const t = {
  lang: "es",
  role: "Arquitecto técnico de software",
  lead: "Arquitecto técnico de software en Telefónica desde 2013, con más de 15 años de experiencia en sistemas backend empresariales. Disponible para proyectos técnicos acotados, integraciones y automatizaciones como complemento a mi actividad principal.",
  description: "Arquitecto técnico de software disponible para encargos y proyectos a tiempo parcial.",
  cv: "", // set "/cv.pdf" and copy your PDF into public/ to show the download button
  ui: {
    skip: "Saltar al contenido",
    contactBtn: "Contactar",
    cvBtn: "Descargar CV (PDF)",
    availability: "Disponibilidad",
    experience: "Experiencia",
    projects: "Proyectos",
    education: "Formación",
    skills: "Habilidades",
    contact: "Contacto",
    contactText: "Cuéntame qué necesitas y te respondo lo antes posible.",
    photoAlt: "Retrato de",
    langLabel: "Idioma",
    moreGithub: "Más proyectos en GitHub",
  },
  availability: {
    text: "Disponible para encargos y proyectos acotados, orientados a entregas concretas y bien definidas, como complemento a mi actividad principal.",
    details: [
      { label: "Modalidad", value: "En remoto, o presencial en Jaén" },
      { label: "Tipo de trabajo", value: "Backend Java y Spring Boot, optimización SQL/Oracle, automatización e integración de APIs (Python y n8n), contenedores Docker, administración de hosts y desarrollo web técnico" },
    ],
  },
  experience: [
    {
      title: "Arquitecto técnico de software",
      company: "Telefónica",
      when: "Nov 2013 – actualidad",
      items: [
        "Evolución y desarrollo de microservicios y servicios backend de alta disponibilidad con Java 17 y Spring Boot, liderando la transición de arquitecturas monolíticas y SOA a servicios desacoplados preparados para la nube.",
        "Diseño e implementación de procesos batch y jobs masivos de datos con Spring Cloud Data Flow y Spring Batch, optimizando rendimiento y consumo de recursos.",
        "Migración y operación de cargas en Red Hat OpenShift (Kubernetes y contenedores), con experiencia previa en WebLogic y Apache HTTP Server.",
        "Capa de persistencia sobre Oracle y SQL con Spring Data JPA, Hibernate y consultas nativas optimizadas.",
        "Integración entre sistemas con APIs REST, manteniendo la interoperabilidad con servicios SOAP heredados (JAX-WS y JAXB).",
        "Gestión del código y del ciclo de vida con Git y Maven; plugins a medida para Eclipse y Maven que agilizan el trabajo de los equipos.",
      ],
    },
    {
      title: "Analista programador",
      company: "Paradigma Tecnológico",
      when: "Sep – Oct 2013",
      items: [
        "Mantuve las aplicaciones web del grupo Atresmedia.",
        "Participé en el desarrollo de la nueva web de Atresplayer con J2EE, Spring, GWT, Hibernate, Maven y Oracle.",
      ],
    },
    {
      title: "Administrador técnico, analista programador y programador",
      company: "Axpe Consulting",
      when: "Jul 2011 – Ago 2013",
      items: [
        "Mantenimiento correctivo, evolutivo y preventivo de aplicaciones de Empleo y Asuntos Sociales de la Comunidad de Madrid.",
        "Desarrollé y mantuve SFOC (subvenciones a la formación continua, con Spring, Hibernate y JSF) y SUQE (buzón de sugerencias y quejas, con Struts).",
        "Administré el sistema de seguimiento de recursos logísticos SSRL, incluido el hardware: terminales portátiles y antenas RFID.",
        "Estimé trabajos, informé al cliente del avance, documenté lo desarrollado y preparé cursos para los usuarios finales.",
      ],
    },
  ],
  projects: [
    {
      name: "data-creation-media",
      url: "https://github.com/sermayoral/data-creation-media",
      text: "Script en Python que detecta las imágenes y vídeos sin fecha de captura, para poder importarlos bien en gestores como PhotoPrism.",
      tech: "Python",
    },
  ],
  education: [
    { title: "Ingeniería en Informática", where: "Universidad de Granada", when: "2004 – 2011" },
  ],
  skills: [
    { label: "Java", value: "Java 17, Spring Boot, Spring Cloud Data Flow, Spring Batch, Spring Data JPA, Hibernate, Maven" },
    { label: "Arquitectura", value: "Microservicios, SOA, migración de monolitos a sistemas cloud-native" },
    { label: "Infraestructura", value: "Red Hat OpenShift, Kubernetes, Docker, administración de hosts" },
    { label: "Bases de datos", value: "Oracle, SQL, PL/SQL y optimización de consultas" },
    { label: "Integración", value: "APIs REST, servicios SOAP (JAX-WS, JAXB)" },
    { label: "Automatización", value: "n8n y Python: automatización de procesos, procesamiento batch e integración de APIs" },
    { label: "Herramientas", value: "Git, Maven, Eclipse, WebLogic, Apache HTTP Server" },
    { label: "Idiomas", value: "Español nativo; inglés bueno leído y escrito, conversación básica; italiano bueno escrito y hablado" },
  ],
};
