// English texts. Same structure as es.ts.
export const t = {
  lang: "en",
  role: "Software technical architect",
  lead: "Software technical architect at Telefónica since 2013, with over 15 years of experience in enterprise backend systems. Available for well-scoped technical projects, integrations and automations alongside my main activity.",
  description: "Software technical architect available for part-time commissions and projects.",
  cv: "", // set "/cv-en.pdf" and copy your PDF into public/ to show the download button
  ui: {
    skip: "Skip to content",
    contactBtn: "Get in touch",
    cvBtn: "Download CV (PDF)",
    availability: "Availability",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    skills: "Skills",
    contact: "Contact",
    contactText: "Tell me what you need and I'll get back to you as soon as I can.",
    photoAlt: "Portrait of",
    langLabel: "Language",
    moreGithub: "More projects on GitHub",
  },
  availability: {
    text: "Available for well-scoped commissions and projects, focused on concrete, well-defined deliverables, alongside my main activity.",
    details: [
      { label: "Format", value: "Remote, or on site in Jaén (Spain)" },
      { label: "Type of work", value: "Java and Spring Boot backend, SQL/Oracle optimization, automation and API integration (Python and n8n), Docker containers, host administration and technical web development" },
    ],
  },
  experience: [
    {
      title: "Software technical architect",
      company: "Telefónica",
      when: "Nov 2013 – present",
      items: [
        "Evolving and developing high-availability microservices and backend services with Java 17 and Spring Boot, leading the move from monolithic and SOA architectures to decoupled, cloud-ready services.",
        "Designing and implementing batch processes and large data jobs with Spring Cloud Data Flow and Spring Batch, optimizing performance and resource use.",
        "Migrating and running workloads on Red Hat OpenShift (Kubernetes and containers), with earlier experience on WebLogic and Apache HTTP Server.",
        "Persistence layer on Oracle and SQL with Spring Data JPA, Hibernate and optimized native queries.",
        "System integration through REST APIs, keeping interoperability with legacy SOAP services (JAX-WS and JAXB).",
        "Code and lifecycle management with Git and Maven; custom Eclipse and Maven plugins that speed up the teams' work.",
      ],
    },
    {
      title: "Analyst programmer",
      company: "Paradigma Tecnológico",
      when: "Sep – Oct 2013",
      items: [
        "Maintained the Atresmedia group's web applications.",
        "Worked on the new Atresplayer website with J2EE, Spring, GWT, Hibernate, Maven and Oracle.",
      ],
    },
    {
      title: "Technical administrator, analyst programmer and programmer",
      company: "Axpe Consulting",
      when: "Jul 2011 – Aug 2013",
      items: [
        "Corrective, evolutionary and preventive maintenance of employment and social affairs applications for the Community of Madrid.",
        "Developed and maintained SFOC (continuing-education grants, with Spring, Hibernate and JSF) and SUQE (suggestions and complaints inbox, with Struts).",
        "Administered SSRL, a logistics resource tracking system, including its hardware: handheld terminals and RFID antennas.",
        "Estimated tasks, reported progress to the client, documented the work and prepared training courses for end users.",
      ],
    },
  ],
  projects: [
    {
      name: "data-creation-media",
      url: "https://github.com/sermayoral/data-creation-media",
      text: "Python script that finds images and videos with no capture date, so they can be imported correctly into managers such as PhotoPrism.",
      tech: "Python",
    },
  ],
  education: [
    { title: "Computer Engineering (Ingeniero en Informática)", where: "University of Granada", when: "2004 – 2011" },
  ],
  skills: [
    { label: "Java", value: "Java 17, Spring Boot, Spring Cloud Data Flow, Spring Batch, Spring Data JPA, Hibernate, Maven" },
    { label: "Architecture", value: "Microservices, SOA, migration of monoliths to cloud-native systems" },
    { label: "Infrastructure", value: "Red Hat OpenShift, Kubernetes, Docker, host administration" },
    { label: "Databases", value: "Oracle, SQL, PL/SQL and query optimization" },
    { label: "Integration", value: "REST APIs, SOAP services (JAX-WS, JAXB)" },
    { label: "Automation", value: "n8n and Python: process automation, batch processing and API integration" },
    { label: "Tools", value: "Git, Maven, Eclipse, WebLogic, Apache HTTP Server" },
    { label: "Languages", value: "Spanish (native); English: good reading and writing, basic conversation; Italian: good written and spoken" },
  ],
};
