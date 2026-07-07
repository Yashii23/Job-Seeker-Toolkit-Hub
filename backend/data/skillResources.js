/**
 * Central dictionary of resources, tips, and project ideas for various skills.
 * Used by the analyzer service as a fallback when a role doesn't define a specific suggestion.
 */

const skillResources = {
  // Frontend & Web
  html: {
    tip: "Master semantic HTML to improve accessibility and SEO.",
    resources: [{ title: "MDN Web Docs: HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" }],
    project: "Build a semantic, accessible landing page",
    practiceTime: "1 week"
  },
  css: {
    tip: "Learn modern CSS layouts like Flexbox and Grid.",
    resources: [{ title: "CSS Tricks", url: "https://css-tricks.com/" }],
    project: "Clone a popular website's layout using only CSS",
    practiceTime: "1-2 weeks"
  },
  javascript: {
    tip: "Focus on ES6+ features, closures, promises, and async/await.",
    resources: [{ title: "JavaScript.info", url: "https://javascript.info/" }],
    project: "Interactive to-do list with local storage",
    practiceTime: "2-3 weeks"
  },
  "dom manipulation": {
    tip: "Understand how to interact with the DOM API using vanilla JavaScript.",
    resources: [{ title: "MDN: Document Object Model", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model" }]
  },
  react: {
    tip: "Learn React fundamentals, hooks, and component lifecycle.",
    resources: [{ title: "React Official Docs", url: "https://react.dev/" }],
    project: "Build a dynamic weather dashboard",
    practiceTime: "2-3 weeks"
  },
  redux: {
    tip: "Learn state management patterns with Redux Toolkit.",
    resources: [{ title: "Redux Toolkit Docs", url: "https://redux-toolkit.js.org/" }]
  },
  "next.js": {
    tip: "Master server-side rendering and static site generation.",
    resources: [{ title: "Next.js Learn", url: "https://nextjs.org/learn" }]
  },
  "tailwind css": {
    tip: "Learn utility-first CSS for rapid UI development.",
    resources: [{ title: "Tailwind CSS Docs", url: "https://tailwindcss.com/docs" }]
  },
  bootstrap: {
    tip: "Familiarize yourself with the Bootstrap grid system and components.",
    resources: [{ title: "Bootstrap Docs", url: "https://getbootstrap.com/" }]
  },
  typescript: {
    tip: "Add static typing to your JavaScript projects to catch errors early.",
    resources: [{ title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html" }]
  },
  "responsive design": {
    tip: "Ensure your applications work seamlessly across all screen sizes using media queries.",
    resources: [{ title: "Web.dev: Responsive Design", url: "https://web.dev/learn/design/" }]
  },

  // Backend & Databases
  "node.js": {
    tip: "Learn asynchronous I/O and building scalable network applications.",
    resources: [{ title: "Node.js Official Guides", url: "https://nodejs.org/en/docs/guides/" }],
    project: "Build a REST API for a blog",
    practiceTime: "2 weeks"
  },
  "express.js": {
    tip: "Master routing, middleware, and API development with Express.",
    resources: [{ title: "Express.js Routing", url: "https://expressjs.com/en/guide/routing.html" }]
  },
  mongodb: {
    tip: "Learn NoSQL database design and document modeling.",
    resources: [{ title: "MongoDB University", url: "https://learn.mongodb.com/" }]
  },
  mongoose: {
    tip: "Learn schema-based data modeling for MongoDB.",
    resources: [{ title: "Mongoose Docs", url: "https://mongoosejs.com/" }]
  },
  java: {
    tip: "Master core Java, collections, streams, and multithreading.",
    resources: [{ title: "Oracle Java Tutorials", url: "https://docs.oracle.com/javase/tutorial/" }]
  },
  oop: {
    tip: "Understand inheritance, polymorphism, encapsulation, and abstraction.",
    resources: [{ title: "Refactoring Guru: OOP", url: "https://refactoring.guru/design-patterns" }]
  },
  "spring boot": {
    tip: "Build production-ready, stand-alone Spring applications.",
    resources: [{ title: "Spring Guides", url: "https://spring.io/guides" }],
    project: "Build an employee management microservice",
    practiceTime: "3 weeks"
  },
  hibernate: {
    tip: "Learn ORM (Object-Relational Mapping) to interact with relational databases.",
    resources: [{ title: "Hibernate ORM", url: "https://hibernate.org/orm/" }]
  },
  mysql: {
    tip: "Learn relational database design and advanced querying.",
    resources: [{ title: "MySQL Tutorial", url: "https://www.mysqltutorial.org/" }]
  },
  sql: {
    tip: "Master joins, aggregations, and complex queries.",
    resources: [{ title: "SQLBolt", url: "https://sqlbolt.com/" }]
  },
  python: {
    tip: "Master Python fundamentals, lists, dictionaries, and list comprehensions.",
    resources: [{ title: "Official Python Tutorial", url: "https://docs.python.org/3/tutorial/" }]
  },
  django: {
    tip: "Learn the 'batteries-included' framework for rapid web development.",
    resources: [{ title: "Django Girls Tutorial", url: "https://tutorial.djangogirls.org/" }]
  },
  flask: {
    tip: "Learn micro-framework patterns for building lightweight APIs.",
    resources: [{ title: "Flask Mega-Tutorial", url: "https://blog.miguelgrinberg.com/post/the-flask-mega-tutorial-part-i-hello-world" }]
  },
  postgresql: {
    tip: "Learn advanced RDBMS features, window functions, and indexing.",
    resources: [{ title: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/" }]
  },

  // DevOps & Tools
  git: {
    tip: "Master version control, branching strategies, and resolving conflicts.",
    resources: [{ title: "Atlassian Git Tutorial", url: "https://www.atlassian.com/git/tutorials" }]
  },
  docker: {
    tip: "Learn containerization to build, ship, and run applications anywhere.",
    resources: [{ title: "Docker 101", url: "https://docs.docker.com/get-started/" }],
    project: "Containerize a full-stack application",
    practiceTime: "1-2 weeks"
  },
  kubernetes: {
    tip: "Learn container orchestration, pods, deployments, and services.",
    resources: [{ title: "Kubernetes Basics", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/" }]
  },
  aws: {
    tip: "Learn core cloud services like EC2, S3, IAM, and RDS.",
    resources: [{ title: "AWS Skill Builder", url: "https://explore.skillbuilder.aws/learn" }]
  },
  linux: {
    tip: "Master the command line, file permissions, and basic bash scripting.",
    resources: [{ title: "Linux Journey", url: "https://linuxjourney.com/" }]
  },
  "rest api": {
    tip: "Understand HTTP methods, status codes, and stateless architecture.",
    resources: [{ title: "REST API Tutorial", url: "https://restfulapi.net/" }]
  },
  webpack: {
    tip: "Learn module bundling, loaders, and plugins for modern web apps.",
    resources: [{ title: "Webpack Concepts", url: "https://webpack.js.org/concepts/" }]
  },
  npm: {
    tip: "Understand package management and dependency resolution.",
    resources: [{ title: "NPM Docs", url: "https://docs.npmjs.com/" }]
  },

  // Data & Analytics
  pandas: {
    tip: "Learn data manipulation and analysis using DataFrames.",
    resources: [{ title: "Pandas User Guide", url: "https://pandas.pydata.org/docs/user_guide/index.html" }]
  },
  numpy: {
    tip: "Master numerical computing and array operations in Python.",
    resources: [{ title: "NumPy Quickstart", url: "https://numpy.org/doc/stable/user/quickstart.html" }]
  },
  excel: {
    tip: "Learn pivot tables, VLOOKUP, and macros for business analysis.",
    resources: [{ title: "Excel Easy", url: "https://www.excel-easy.com/" }]
  },
  tableau: {
    tip: "Create interactive and shareable dashboards.",
    resources: [{ title: "Tableau Training", url: "https://www.tableau.com/learn/training" }]
  },

  // Mobile & Design
  "react native": {
    tip: "Build cross-platform mobile apps using React principles.",
    resources: [{ title: "React Native Basics", url: "https://reactnative.dev/docs/getting-started" }]
  },
  swift: {
    tip: "Learn iOS app development with Apple's modern language.",
    resources: [{ title: "Swift.org", url: "https://www.swift.org/" }]
  },
  figma: {
    tip: "Master vector graphics, prototyping, and collaborative design.",
    resources: [{ title: "Figma Learn", url: "https://help.figma.com/hc/en-us" }]
  },
  wireframing: {
    tip: "Learn to plan layouts and user flows before high-fidelity design.",
    resources: [{ title: "Wireframing Guide", url: "https://careerfoundry.com/en/blog/ux-design/what-is-a-wireframe-guide-and-examples/" }]
  }
};

/**
 * Get suggestions and resources for a specific skill.
 * Automatically generates a fallback search link if the skill isn't in the dictionary.
 */
function getSkillResources(keywordName) {
  const key = keywordName.toLowerCase();
  
  if (skillResources[key]) {
    return skillResources[key];
  }

  // Fallback generation for unknown skills
  return {
    tip: `Demonstrate your knowledge of ${keywordName} with practical examples.`,
    resources: [
      { 
        title: `Search tutorials for ${keywordName}`, 
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(keywordName + ' tutorial')}` 
      },
      { 
        title: `Documentation search`, 
        url: `https://www.google.com/search?q=${encodeURIComponent(keywordName + ' documentation')}` 
      }
    ]
  };
}

module.exports = {
  getSkillResources
};
