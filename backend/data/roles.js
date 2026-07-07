/**
 * Predefined job roles with their required keywords
 * and synonym mappings.
 */

const roles = [
  {
    "id": "frontend-developer",
    "title": "Frontend Developer",
    "categories": {
      "Core Technical Skills": [
        {
          "name": "HTML",
          "weight": 8,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "CSS",
          "weight": 8,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "JavaScript",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "DOM Manipulation",
          "weight": 6,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Frameworks & Libraries": [
        {
          "name": "React",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Redux",
          "weight": 6,
          "priority": "preferred",
          "difficulty": "advanced"
        },
        {
          "name": "Next.js",
          "weight": 4,
          "priority": "bonus",
          "difficulty": "advanced"
        },
        {
          "name": "Tailwind CSS",
          "weight": 5,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Bootstrap",
          "weight": 3,
          "priority": "bonus",
          "difficulty": "beginner"
        }
      ],
      "Tools & Platforms": [
        {
          "name": "Git",
          "weight": 8,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "Webpack",
          "weight": 4,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "Vite",
          "weight": 4,
          "priority": "bonus",
          "difficulty": "intermediate"
        },
        {
          "name": "npm",
          "weight": 5,
          "priority": "required",
          "difficulty": "beginner"
        }
      ],
      "Other Concepts": [
        {
          "name": "REST API",
          "weight": 7,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Responsive Design",
          "weight": 8,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "TypeScript",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Soft Skills": [
        {
          "name": "Communication",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Problem Solving",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Teamwork",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        }
      ]
    },
    "synonyms": {
      "javascript": [
        "js",
        "es6"
      ],
      "react": [
        "reactjs",
        "react.js"
      ],
      "rest api": [
        "restful api"
      ],
      "responsive design": [
        "mobile first"
      ],
      "git": [
        "github"
      ],
      "npm": [
        "yarn",
        "pnpm"
      ],
      "typescript": [
        "ts"
      ]
    }
  },
  {
    "id": "mern-stack-developer",
    "title": "MERN Stack Developer",
    "categories": {
      "Frontend": [
        {
          "name": "React",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "HTML",
          "weight": 6,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "CSS",
          "weight": 6,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "JavaScript",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        }
      ],
      "Backend & Database": [
        {
          "name": "Node.js",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Express.js",
          "weight": 9,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "MongoDB",
          "weight": 9,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Mongoose",
          "weight": 6,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Concepts & Tools": [
        {
          "name": "REST API",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "JWT",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "advanced"
        },
        {
          "name": "Git",
          "weight": 6,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "Authentication",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        }
      ],
      "Soft Skills": [
        {
          "name": "Communication",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Problem Solving",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        }
      ]
    },
    "synonyms": {
      "mongodb": [
        "mongo"
      ],
      "express.js": [
        "express"
      ],
      "react": [
        "reactjs"
      ],
      "node.js": [
        "node",
        "nodejs"
      ],
      "javascript": [
        "js"
      ],
      "git": [
        "github"
      ]
    }
  },
  {
    "id": "java-developer",
    "title": "Java Developer",
    "categories": {
      "Core Language": [
        {
          "name": "Java",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "OOP",
          "weight": 8,
          "priority": "required",
          "difficulty": "beginner"
        }
      ],
      "Frameworks": [
        {
          "name": "Spring Boot",
          "weight": 10,
          "priority": "required",
          "difficulty": "advanced"
        },
        {
          "name": "Hibernate",
          "weight": 8,
          "priority": "preferred",
          "difficulty": "advanced"
        },
        {
          "name": "Servlets",
          "weight": 4,
          "priority": "bonus",
          "difficulty": "intermediate"
        }
      ],
      "Databases": [
        {
          "name": "MySQL",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "SQL",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "JDBC",
          "weight": 5,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Architecture & Tools": [
        {
          "name": "REST API",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Microservices",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "advanced"
        },
        {
          "name": "Maven",
          "weight": 6,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "JUnit",
          "weight": 6,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "Git",
          "weight": 6,
          "priority": "required",
          "difficulty": "beginner"
        }
      ],
      "Soft Skills": [
        {
          "name": "Problem Solving",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Teamwork",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        }
      ]
    },
    "synonyms": {
      "java": [
        "core java"
      ],
      "spring boot": [
        "spring"
      ],
      "hibernate": [
        "jpa"
      ],
      "mysql": [
        "postgresql"
      ],
      "git": [
        "github"
      ],
      "maven": [
        "gradle"
      ]
    }
  },
  {
    "id": "python-developer",
    "title": "Python Developer",
    "categories": {
      "Core Language": [
        {
          "name": "Python",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "OOP",
          "weight": 7,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "Data Structures",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Frameworks": [
        {
          "name": "Django",
          "weight": 9,
          "priority": "required",
          "difficulty": "advanced"
        },
        {
          "name": "Flask",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "FastAPI",
          "weight": 5,
          "priority": "bonus",
          "difficulty": "intermediate"
        }
      ],
      "Databases": [
        {
          "name": "PostgreSQL",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "SQL",
          "weight": 7,
          "priority": "required",
          "difficulty": "intermediate"
        }
      ],
      "Tools": [
        {
          "name": "REST API",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Git",
          "weight": 6,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "Linux",
          "weight": 5,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Testing",
          "weight": 5,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Soft Skills": [
        {
          "name": "Analytical Thinking",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        }
      ]
    },
    "synonyms": {
      "python": [
        "py"
      ],
      "django": [
        "django rest framework"
      ],
      "flask": [
        "flask restful"
      ],
      "postgresql": [
        "postgres"
      ],
      "git": [
        "github"
      ],
      "testing": [
        "pytest"
      ]
    }
  },
  {
    "id": "data-analyst",
    "title": "Data Analyst",
    "categories": {
      "Data Manipulation": [
        {
          "name": "Python",
          "weight": 9,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Pandas",
          "weight": 9,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "NumPy",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Databases & Tools": [
        {
          "name": "SQL",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Excel",
          "weight": 8,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "Jupyter",
          "weight": 5,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Git",
          "weight": 4,
          "priority": "bonus",
          "difficulty": "beginner"
        }
      ],
      "Data Visualization": [
        {
          "name": "Tableau",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Power BI",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "Data Visualization",
          "weight": 9,
          "priority": "required",
          "difficulty": "beginner"
        }
      ],
      "Concepts": [
        {
          "name": "Statistics",
          "weight": 7,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "ETL",
          "weight": 6,
          "priority": "preferred",
          "difficulty": "advanced"
        }
      ],
      "Soft Skills": [
        {
          "name": "Communication",
          "weight": 4,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Problem Solving",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        }
      ]
    },
    "synonyms": {
      "python": [
        "python3"
      ],
      "sql": [
        "mysql",
        "postgresql"
      ],
      "excel": [
        "spreadsheet"
      ],
      "tableau": [
        "data studio"
      ],
      "power bi": [
        "powerbi"
      ],
      "data visualization": [
        "matplotlib",
        "seaborn"
      ]
    }
  },
  {
    "id": "devops-engineer",
    "title": "DevOps Engineer",
    "categories": {
      "CI/CD & Source Control": [
        {
          "name": "Git",
          "weight": 9,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "Jenkins",
          "weight": 8,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "GitHub Actions",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "GitLab CI",
          "weight": 6,
          "priority": "bonus",
          "difficulty": "intermediate"
        }
      ],
      "Containers & Orchestration": [
        {
          "name": "Docker",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Kubernetes",
          "weight": 9,
          "priority": "required",
          "difficulty": "advanced"
        }
      ],
      "Cloud Providers": [
        {
          "name": "AWS",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Azure",
          "weight": 6,
          "priority": "bonus",
          "difficulty": "intermediate"
        },
        {
          "name": "GCP",
          "weight": 5,
          "priority": "bonus",
          "difficulty": "intermediate"
        }
      ],
      "Infrastructure as Code": [
        {
          "name": "Terraform",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Ansible",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Monitoring & OS": [
        {
          "name": "Linux",
          "weight": 9,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Prometheus",
          "weight": 6,
          "priority": "preferred",
          "difficulty": "advanced"
        },
        {
          "name": "Grafana",
          "weight": 6,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Soft Skills": [
        {
          "name": "Problem Solving",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Collaboration",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        }
      ]
    },
    "synonyms": {
      "git": [
        "github",
        "gitlab"
      ],
      "aws": [
        "amazon web services"
      ],
      "gcp": [
        "google cloud"
      ],
      "kubernetes": [
        "k8s"
      ],
      "linux": [
        "ubuntu",
        "bash",
        "shell"
      ]
    }
  },
  {
    "id": "mobile-developer",
    "title": "Mobile Developer",
    "categories": {
      "Languages": [
        {
          "name": "Swift",
          "weight": 8,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "Kotlin",
          "weight": 8,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "Dart",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "JavaScript",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Frameworks": [
        {
          "name": "React Native",
          "weight": 9,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Flutter",
          "weight": 8,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "iOS",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "Android",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Tools & API": [
        {
          "name": "REST API",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Git",
          "weight": 7,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "Firebase",
          "weight": 6,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "GraphQL",
          "weight": 4,
          "priority": "bonus",
          "difficulty": "advanced"
        }
      ],
      "Soft Skills": [
        {
          "name": "Attention to Detail",
          "weight": 3,
          "priority": "preferred",
          "difficulty": "beginner"
        }
      ]
    },
    "synonyms": {
      "react native": [
        "expo"
      ],
      "ios": [
        "xcode"
      ],
      "android": [
        "android studio"
      ],
      "git": [
        "github"
      ]
    }
  },
  {
    "id": "ui-ux-designer",
    "title": "UI/UX Designer",
    "categories": {
      "Design Tools": [
        {
          "name": "Figma",
          "weight": 10,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Adobe XD",
          "weight": 6,
          "priority": "preferred",
          "difficulty": "intermediate"
        },
        {
          "name": "Sketch",
          "weight": 5,
          "priority": "bonus",
          "difficulty": "intermediate"
        },
        {
          "name": "Photoshop",
          "weight": 4,
          "priority": "bonus",
          "difficulty": "intermediate"
        }
      ],
      "Design Concepts": [
        {
          "name": "Wireframing",
          "weight": 9,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "Prototyping",
          "weight": 9,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "User Research",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        },
        {
          "name": "Usability Testing",
          "weight": 7,
          "priority": "preferred",
          "difficulty": "intermediate"
        }
      ],
      "Web Technologies": [
        {
          "name": "HTML",
          "weight": 5,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "CSS",
          "weight": 5,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Responsive Design",
          "weight": 8,
          "priority": "required",
          "difficulty": "intermediate"
        }
      ],
      "Soft Skills": [
        {
          "name": "Creativity",
          "weight": 4,
          "priority": "preferred",
          "difficulty": "beginner"
        },
        {
          "name": "Communication",
          "weight": 4,
          "priority": "required",
          "difficulty": "beginner"
        },
        {
          "name": "Attention to Detail",
          "weight": 4,
          "priority": "required",
          "difficulty": "beginner"
        }
      ]
    },
    "synonyms": {
      "figma": [
        "figjam"
      ],
      "adobe xd": [
        "xd"
      ],
      "wireframing": [
        "mockups"
      ],
      "user research": [
        "user testing",
        "ux research"
      ]
    }
  }
];

module.exports = roles;
