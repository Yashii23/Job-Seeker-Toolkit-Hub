const fs = require("fs");
const PDFDocument = require("pdfkit");

function createTestResume() {
  const doc = new PDFDocument({ margin: 50 });
  const stream = fs.createWriteStream("test_resume.pdf");
  doc.pipe(stream);

  // Header / Contact info
  doc.fontSize(26).font("Helvetica-Bold").text("Sanskar Gupta", { align: "center" });
  doc.fontSize(10).font("Helvetica").text("Email: sanskarg1230@gmail.com | Phone: 919238825025", { align: "center" });
  doc.text("GitHub: github.com/sanskarg1230-sudo", { align: "center" });
  doc.moveDown(1.5);

  // Profile Summary
  doc.fontSize(14).font("Helvetica-Bold").text("Profile Summary");
  doc.fontSize(10).font("Helvetica").text(
    "Motivated Computer Science student with hands-on experience in frontend and backend development. " +
    "Experienced in building responsive web applications using React.js, HTML, CSS, and JavaScript, along with backend " +
    "programming knowledge in Java and database management using MySQL. Familiar with Git, GitHub, and modern development tools."
  );
  doc.moveDown(1.5);

  // Skills
  doc.fontSize(14).font("Helvetica-Bold").text("Technical Skills");
  doc.fontSize(10).font("Helvetica").text(
    "Languages: JavaScript, Java, SQL, HTML, CSS, C++\n" +
    "Frameworks/Libraries: React, Redux, Express.js, Node.js, Spring Boot, Tailwind CSS, Bootstrap\n" +
    "Databases & Tools: MongoDB, MySQL, Git, REST API, JWT"
  );
  doc.moveDown(1.5);

  // Experience
  doc.fontSize(14).font("Helvetica-Bold").text("Experience");
  doc.fontSize(10).font("Helvetica").text("Fresher / CS Student");
  doc.moveDown(1.5);

  // Projects
  doc.fontSize(14).font("Helvetica-Bold").text("Projects");
  
  doc.fontSize(11).font("Helvetica-Bold").text("Hostel Management System");
  doc.fontSize(10).font("Helvetica").text(
    "Built a web-based Hostel Management System to simplify hostel administration. " +
    "Developed the frontend interface using React, HTML, CSS, and JavaScript. " +
    "Implemented the backend and CRUD operations using Node.js, Express.js, and MongoDB. " +
    "Designed database structure and handled REST API routes, user authentication, and data validation."
  );
  doc.moveDown(0.5);

  doc.fontSize(11).font("Helvetica-Bold").text("PashuPhechan");
  doc.fontSize(10).font("Helvetica").text(
    "Developed a web application designed to identify animal breeds from uploaded images. " +
    "Implemented the frontend using HTML, CSS, and JavaScript. Integrated breed prediction API and worked on image upload flow."
  );

  doc.end();
  
  stream.on("finish", () => {
    console.log("SUCCESS: test_resume.pdf generated successfully!");
  });
}

createTestResume();
