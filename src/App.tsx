
import "./App.css";

const EMAIL = "abderrahmenhachemi@gmail.com";

const projects = [
  {
    number: "01",
    name: "InvoiceAI",
    category: "Finance & Invoice Processing",
    description:
      "A professional invoice management platform that extracts and organizes invoice data from PDF files and images using OCR technology.",
    stack: "Python · FastAPI · React · TypeScript",
    link: "https://invoice-ai-puce-two.vercel.app",
    github: "https://github.com/hachemiabderrahmen2-sketch/InvoiceAI",
  },
  {
    number: "02",
    name: "MiniCRM",
    category: "Business Management",
    description:
      "A customer relationship management system for organizing customer information, managing contacts and monitoring business activities.",
    stack: "Python · FastAPI · React · SQLAlchemy",
    link: "https://minicrm-xi-two.vercel.app",
    github: "https://github.com/hachemiabderrahmen2-sketch/MiniCRM",
  },
  {
    number: "03",
    name: "SupportPilot",
    category: "Customer Support",
    description:
      "A customer support management application designed to organize tickets, track requests and improve support operations.",
    stack: "Python · FastAPI · React · TypeScript",
    link: "https://support-pilot-khaki.vercel.app",
    github: "https://github.com/hachemiabderrahmen2-sketch/SupportPilot",
  },
  {
    number: "04",
    name: "KnowledgeAI",
    category: "Document Management",
    description:
      "A document management application that indexes PDF files and allows users to search and retrieve relevant information.",
    stack: "Python · FastAPI · React · SQLAlchemy",
    link: "https://knowledge-ai-nine.vercel.app",
    github: "https://github.com/hachemiabderrahmen2-sketch/KnowledgeAI",
  },
  {
    number: "05",
    name: "FlowAutomate",
    category: "Workflow Automation",
    description:
      "A workflow automation platform for creating, executing and managing business processes efficiently.",
    stack: "Python · FastAPI · React · SQLAlchemy",
    link: "https://flowautomate-cyan.vercel.app",
    github: "https://github.com/hachemiabderrahmen2-sketch/flowautomate",
  },
];

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Professional, responsive websites, business websites, landing pages and personal websites.",
  },
  {
    number: "02",
    title: "Web Application Development",
    description:
      "Custom web applications, dashboards, management platforms and interactive business systems.",
  },
  {
    number: "03",
    title: "Backend Development",
    description:
      "Backend systems, REST APIs, server-side development and application integrations.",
  },
  {
    number: "04",
    title: "Business & Financial Software",
    description:
      "CRM systems, invoice management, financial applications and administrative tools.",
  },
  {
    number: "05",
    title: "Workflow Automation",
    description:
      "Automation of repetitive tasks and business processes to improve productivity.",
  },
  {
    number: "06",
    title: "Maintenance & Improvements",
    description:
      "Bug fixing, performance improvements, website updates and deployment support.",
  },
];

const skills = [
  "Python",
  "Java",
  "C",
  "JavaScript",
  "TypeScript",
  "React",
  "HTML5",
  "CSS3",
  "FastAPI",
  "SQL",
  "REST APIs",
  "Git & GitHub",
  "Responsive Design",
  "Database Management",
  "Workflow Automation",
];

const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

function App() {
  return (
    <main>
      <nav className="navbar">
        <a className="logo" href="#home">
          AH<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </div>

        <a
          className="nav-contact"
          href={gmailLink}
          target="_blank"
          rel="noreferrer"
        >
          Contact Me ↗
        </a>
      </nav>

      <section className="hero" id="home">
        <p className="eyebrow">
          FULL-STACK DEVELOPER · FREELANCER
        </p>

        <h1>
          Turning Ideas Into
          <br />
          <span>Digital Solutions.</span>
        </h1>

        <p className="hero-description">
          I design and develop modern websites, web applications
          and custom software solutions that help businesses
          grow, operate efficiently and achieve their goals.
        </p>

        <div className="hero-actions">
          <a className="primary-button" href="#projects">
            Explore My Projects ↓
          </a>

          <a
            className="secondary-button"
            href={gmailLink}
            target="_blank"
            rel="noreferrer"
          >
            Hire Me ↗
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>05</strong>
            <span>Developed Projects</span>
          </div>

          <div>
            <strong>Full-Stack</strong>
            <span>Development</span>
          </div>

          <div>
            <strong>Business</strong>
            <span>Focused Solutions</span>
          </div>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MY WORK</p>
            <h2>Selected Projects<span>.</span></h2>
          </div>

          <p>
            A selection of applications and digital products
            developed to solve practical business problems.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="card-top">
                <span className="project-number">
                  {project.number}
                </span>
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <p className="stack">{project.stack}</p>

              <div className="card-links">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo ↗
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  Source Code ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHAT I OFFER</p>
            <h2>My Services<span>.</span></h2>
          </div>

          <p>
            Practical development services tailored to
            businesses, entrepreneurs and individuals.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">
                {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <p className="eyebrow">ABOUT ME</p>

        <h2>
          Technology meets business understanding<span>.</span>
        </h2>

        <p className="about-description">
          I'm a developer with an academic background in
          banking and financial management, combining
          technical development skills with an understanding
          of business operations and financial processes.

          I focus on building useful, reliable and user-friendly
          digital solutions that address real-world needs.
        </p>

        <h3 className="skills-title">Technologies & Skills</h3>

        <div className="skills">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">LET'S WORK TOGETHER</p>

        <h2>
          Have a project in mind?
          <br />
          <span>Let's build it.</span>
        </h2>

        <p>
          Whether you need a website, a custom application
          or a business automation solution, let's discuss
          how I can help.
        </p>

        <a
          className="primary-button"
          href={gmailLink}
          target="_blank"
          rel="noreferrer"
        >
          Contact Me via Gmail ↗
        </a>

        <p className="email-address">{EMAIL}</p>
      </section>

      <footer>
        <div>
          <a className="logo" href="#home">
            AH<span>.</span>
          </a>

          <p>Building useful digital products.</p>
        </div>

        <a
          href={gmailLink}
          target="_blank"
          rel="noreferrer"
        >
          Get in Touch ↗
        </a>

        <p className="copyright">
          © {new Date().getFullYear()} Abderrahmen. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

export default App;
