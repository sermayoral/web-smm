// Textos en español. Los de inglés están en en.ts (misma estructura).
export const t = {
  lang: "es",
  role: "Arquitecto técnico de software",
  lead: "Arquitecto técnico de software en Telefónica desde 2013, con más de 15 años de experiencia en sistemas backend empresariales. Fuera de mi jornada, acepto encargos y proyectos a tiempo parcial.",
  description: "Arquitecto técnico de software disponible para encargos y proyectos a tiempo parcial.",
  cv: "", // pon "/cv.pdf" y copia tu PDF a public/ para mostrar el botón de descarga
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
    text: "Busco encargos y proyectos a tiempo parcial como complemento a mi trabajo principal.",
    details: [
      { label: "Dedicación", value: "2–3 horas al día" },
      { label: "Modalidad", value: "En remoto, o presencial en Jaén" },
      { label: "Tipo de trabajo", value: "Backend Java y Spring Boot, automatización e integración de APIs con Python, y optimización de consultas SQL en Oracle" },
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
    { label: "Cloud", value: "Red Hat OpenShift, Kubernetes, contenedores" },
    { label: "Bases de datos", value: "Oracle, SQL, PL/SQL y optimización de consultas" },
    { label: "Integración", value: "APIs REST, servicios SOAP (JAX-WS, JAXB)" },
    { label: "Python", value: "Automatización, procesamiento batch e integración de APIs" },
    { label: "Herramientas", value: "Git, Maven, Eclipse, WebLogic, Apache HTTP Server" },
    { label: "Idiomas", value: "Español nativo; inglés bueno leído y escrito, conversación básica; italiano bueno escrito y hablado" },
  ],
};
