import "./App.css";

const projects = [
  {
    number: "01",
    name: "InvoiceAI",
    category: "Finance & Document Processing",
    description:
      "Invoice management platform with PDF data extraction and OCR processing.",
    stack: "FastAPI · React · Python · SQLite",
    link: "https://invoice-ai-puce-two.vercel.app",
    github: "https://github.com/hachemiabderrahmen2-sketch/InvoiceAI",
  },
  {
    number: "02",
    name: "MiniCRM",
    category: "Customer Management",
    description:
      "A lightweight CRM to manage customers, contacts and business activities.",
    stack: "FastAPI · React · TypeScript · SQLAlchemy",
    link: "https://minicrm-xi-two.vercel.app",
    github: "https://github.com/hachemiabderrahmen2-sketch/MiniCRM",
  },
  {
    number: "03",
    name: "SupportPilot",
    category: "Customer Support",
    description:
      "A support dashboard to organize customer tickets and track requests.",
    stack: "FastAPI · React · TypeScript · SQLite",
    link: "https://support-pilot-khaki.vercel.app",
    github: "https://github.com/hachemiabderrahmen2-sketch/SupportPilot",
  },
  {
    number: "04",
    name: "KnowledgeAI",
    category: "Document Management",
    description:
      "A document knowledge platform with PDF indexing and content search.",
    stack: "FastAPI · React · Python · SQLAlchemy",
    link: "https://knowledge-ai-nine.vercel.app",
    github: "https://github.com/hachemiabderrahmen2-sketch/KnowledgeAI",
  },
  {
    number: "05",
    name: "FlowAutomate",
    category: "Workflow Automation",
    description:
      "A business workflow platform for creating and running automated processes.",
    stack: "FastAPI · React · Python · SQLAlchemy",
    link: "https://flowautomate-cyan.vercel.app",
    github: "https://github.com/hachemiabderrahmen2-sketch/flowautomate",
  },
];

function App() {
  return (
    <main>
      <nav className="navbar">
        <a className="logo" href="#">AH<span>.</span></a>
        <a className="nav-contact" href="mailto:contact@example.com">
          Contact Me ↗
        </a>
      </nav>

      <section className="hero">
        <p className="eyebrow">FULL-STACK DEVELOPER · FREELANCER</p>
        <h1>
          Building digital
          <br />
          solutions for <span>business.</span>
        </h1>
        <p className="hero-description">
          I build practical web applications that help businesses manage
          operations, customers, documents and workflows.
        </p>
        <div className="hero-actions">
          <a className="primary-button" href="#projects">
            Explore My Work ↓
          </a>
          <a className="secondary-button" href="mailto:contact@example.com">
            Get in Touch ↗
          </a>
        </div>
        <div className="hero-stats">
          <div><strong>05</strong><span>Projects</span></div>
          <div><strong>Full-Stack</strong><span>Development</span></div>
          <div><strong>Business</strong><span>Focused Solutions</span></div>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PORTFOLIO</p>
            <h2>Selected Projects<span>.</span></h2>
          </div>
          <p>Practical applications designed to solve real business problems.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="card-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <p className="stack">{project.stack}</p>
              <div className="card-links">
                <a href={project.link} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a>
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about">
        <p className="eyebrow">WHAT I DO</p>
        <h2>Technology with a business mindset.</h2>
        <div className="skills">
          <span>Python</span>
          <span>FastAPI</span>
          <span>React</span>
          <span>TypeScript</span>
          <span>SQL</span>
          <span>REST APIs</span>
          <span>Web Applications</span>
          <span>Automation</span>
        </div>
      </section>

      <footer>
        <div>
          <a className="logo" href="#">AH<span>.</span></a>
          <p>Building useful digital products.</p>
        </div>
        <a href="mailto:abderrahmenhachemi@gmail.com">Let's work together ↗</a>
        <p className="copyright">© 2026 Abderrahmen. All rights reserved.</p>
      </footer>
    </main>
  );
}

export default App;