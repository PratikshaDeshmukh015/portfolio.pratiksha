/**
 * Centralized Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Verified personal & project data for Pratiksha Deshmukh.
 * Update the empty strings or arrays below when you are ready to plug in your
 * real email, social profiles, project repository links, photo, resume PDF,
 * passing year, or verified internships/certifications.
 */
window.PORTFOLIO_CONFIG = {
  profile: {
    name: "Pratiksha Deshmukh",
    initials: "PD",
    role: "Full Stack Java Developer",
    roles: [
      "Full Stack Java Developer",
      "Spring Boot Backend Engineer",
      "React & Web Developer",
      "Java & MySQL Problem Solver"
    ],
    tagline: "Passionate about building scalable web applications.",
    heroIntro:
      "Computer Science and Engineering graduate focused on designing clean Spring Boot REST APIs, relational MySQL architectures, and responsive web interfaces.",
    availability: "Open to Software Engineer / Java Developer Roles",
    photoUrl: "assets/photo.jpeg",
    resumePdfUrl: "assets/Pratiksha-Deshmukh-Resume.pdf"
  },

  contact: {
    email: "pratikshadeshmukh458@gmail.com",
    linkedin: "https://www.linkedin.com/in/pratiksha-deshmukh15/",
    github: "https://github.com/PratikshaDeshmukh015",
    location: "Pune, Maharashtra",
    formEndpoint: "https://formsubmit.co/ajax/pratikshadeshmukh458@gmail.com"
  },

  about: {
    heading: "Engineering reliable systems from database schema to user interface.",
    paragraphs: [
      "I am a Computer Science and Engineering student at Symbiosis Skills and Professional University with a strong foundation in software development, object-oriented design, and problem solving.",
      "My core engineering focus spans Java, Spring Boot, Hibernate/JPA, RESTful APIs, MySQL, and modern frontend development with React.js, HTML5, CSS3, JavaScript, and Tailwind CSS.",
      "I enjoy building practical full-stack applications—like date-validated booking engines and resource management systems—while continuously sharpening my backend architecture and algorithmic thinking."
    ],
    highlights: [
      { value: "7.42 / 10", label: "B.Tech CSE CGPA" },
      { value: "3", label: "Featured Full-Stack & ML Projects" },
      { value: "Java + React", label: "Core Full-Stack Focus" },
      { value: "MySQL", label: "Relational Data Modeling" }
    ]
  },

  skills: [
    {
      category: "Programming Languages",
      icon: "code-2",
      accent: "purple",
      description: "Strongly typed OOP, scripting, and relational querying fundamentals.",
      items: [
        { name: "Java", level: "Core & OOP" },
        { name: "Python", level: "ML & Scripting" },
        { name: "JavaScript", level: "ES6+ & DOM" },
        { name: "SQL", level: "Queries & Joins" }
      ]
    },
    {
      category: "Frontend",
      icon: "layout-grid",
      accent: "cyan",
      description: "Responsive, accessible interfaces with modern layout systems.",
      items: [
        { name: "HTML5", level: "Semantic Markup" },
        { name: "CSS3", level: "Grid & Flexbox" },
        { name: "JavaScript", level: "Async & SPA UI" },
        { name: "React.js", level: "Component UI" },
        { name: "Tailwind CSS", level: "Utility Styling" }
      ]
    },
    {
      category: "Backend",
      icon: "server",
      accent: "blue",
      description: "Layered enterprise Java APIs, validation, and ORM persistence.",
      items: [
        { name: "Core Java", level: "Collections & Streams" },
        { name: "Advanced Java", level: "JDBC & Servlets" },
        { name: "Spring Boot", level: "Auto-Config & Security" },
        { name: "Spring MVC", level: "Controllers & Routing" },
        { name: "REST APIs", level: "JSON & Validation" },
        { name: "Hibernate / JPA", level: "ORM & Transactions" }
      ]
    },
    {
      category: "Database",
      icon: "database",
      accent: "cyan",
      description: "Normalized schemas, foreign-key integrity, and query performance.",
      items: [
        { name: "MySQL", level: "Schema Design & Indexing" }
      ]
    },
    {
      category: "Tools & Workflow",
      icon: "wrench",
      accent: "purple",
      description: "Version control, API testing, dependency management, and IDEs.",
      items: [
        { name: "Git", level: "Branching & History" },
        { name: "GitHub", level: "Repo Hosting" },
        { name: "VS Code", level: "Web & Python Dev" },
        { name: "IntelliJ IDEA", level: "Java & Spring Dev" },
        { name: "Postman", level: "API Testing" },
        { name: "Maven", level: "Build & Dependencies" }
      ]
    }
  ],

  projects: [
    {
      id: "farmhouse-booking",
      featuredBadge: "01 · FLAGSHIP FULL-STACK",
      category: "fullstack",
      title: "Farm House Booking System",
      summary:
        "End-to-end online farmhouse reservation platform preventing double-bookings with date/time slot validation, authentication, admin controls, discounts, and payment workflows.",
      features: [
        "Online farmhouse discovery & interactive booking flow",
        "Date-based booking availability verification",
        "Conflict prevention blocking multiple bookings on the same date/time slot",
        "Role-based user authentication and admin management dashboard",
        "Discount coupon calculation and integrated payment workflow"
      ],
      stack: ["React.js", "Spring Boot", "MySQL", "REST API", "JPA / Hibernate"],
      screenshotUrl: "", // Optional real screenshot path e.g. "assets/farmhouse.png"
      githubUrl: "https://github.com/PratikshaDeshmukh015/farm_house",
      liveUrl: "https://farmhouse-trips.vercel.app/",
      previewType: "farmhouse"
    },
    {
      id: "blood-bank",
      featuredBadge: "02 · JAVA BACKEND & WEB",
      category: "backend",
      title: "Blood Bank Management System",
      summary:
        "Healthcare resource platform connecting donors and blood requests through structured Spring Boot endpoints, blood-group filtering, and rapid donor search.",
      features: [
        "Donor registration, profile updates, and availability management",
        "Hospital and patient blood request submission & status tracking",
        "Instant blood group filtering (A+, O-, AB+, etc.)",
        "Fast donor search functionality by blood group and eligibility"
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "Spring Boot", "MySQL"],
      screenshotUrl: "",
      githubUrl: "https://github.com/PratikshaDeshmukh015/BLOOD_BANKSYSTEM",
      liveUrl: "",
      previewType: "bloodbank"
    },
    {
      id: "spam-detection",
      featuredBadge: "03 · PYTHON & MACHINE LEARNING",
      category: "ml",
      title: "Spam Email Detection System",
      summary:
        "Machine learning classifier built with Python and Streamlit that converts email text into TF-IDF vectors and classifies spam vs. legitimate messages using Multinomial Naive Bayes.",
      features: [
        "Text preprocessing & TF-IDF feature extraction pipeline",
        "Multinomial Naive Bayes supervised classification model",
        "Interactive Streamlit web interface for real-time email inspection",
        "Clear spam vs. legitimate (ham) prediction output"
      ],
      stack: ["Python", "Scikit-learn", "TF-IDF", "Multinomial Naive Bayes", "Streamlit"],
      screenshotUrl: "",
      githubUrl: "https://github.com/PratikshaDeshmukh015/Spam_Email_Classification",
      liveUrl: "",
      previewType: "spam"
    }
  ],

  education: [
    {
      period: "Passing Year: Add in config.js",
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science and Engineering",
      institution: "Dr Babasaheb Ambedkar Technology & University lonere",
      grade: "CGPA: 7.42 / 10",
      details: [
        "Focused on Core Java, Spring Boot backend engineering, relational databases (MySQL), and full-stack web architecture.",
        "Applied academic CS fundamentals across full-stack Java, web, and machine learning projects."
      ]
    }
  ],

  experienceAndAchievements: {
    internships: [
      {
        title: "Internship Letter",
        org: "Verified Internship Credential",
        period: "Internship Record",
        description: "Official internship completion certificate.",
        credentialUrl: "assets/DHIPAN_INT_2026_102_INTERNSHIP_COMPLETION_CERTIFICATE_Pratiksha_Deshmukh.pdf"
      }
    ],
    certifications: [
      // Add verified certifications here, e.g.:
      // { title: "Spring Boot & REST APIs", issuer: "Platform", year: "2025", credentialUrl: "" }
    ],
    workshops: [
      {
        title: "Training Certificate",
        org: "Training",
        period: "Certificate",
        description: "Official training certificate.",
        credentialUrl: "assets/traningCertificate.jpeg"
      }
    ],
    events: [
      // Add verified college technical events here
    ],
    achievements: [],
    credentials: [
      {
        title: "Degree Certificate",
        org: "Academic Credential",
        period: "B.Tech CSE",
        description: "Official degree certificate.",
        credentialUrl: "assets/Degree_Certificate.jpeg"
      }
    ],
    portfolio: [
      {
        title: "Pratiksha Deshmukh | Full Stack Java Developer Portfolio",
        org: "Personal Portfolio",
        period: "Live Website",
        description: "Explore my projects, skills, and experience.",
        credentialUrl: "https://portfoliopratiksha.vercel.app/",
        linkLabel: "Visit Portfolio"
      }
    ]
  }
};
