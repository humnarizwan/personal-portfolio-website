
import './Projects.css';

function Projects() {
  return (
    <section id="projects" className="projects">

      <div className="projects-heading">
        <span>MY RECENT WORK</span>
        <h2>My <span>Projects</span></h2>
        <p>Some projects I have built using my frontend skills.</p>
      </div>

      <div className="project-container">

        <div className="project-card">
          <div className="project-preview portfolio-preview">
            <span className="preview-label">MY PORTFOLIO</span>
            <h3>Hello, I'm Humna</h3>
            <p>Frontend Developer</p>
            <div className="preview-button">Contact Me</div>
          </div>

          <div className="project-info">
            <span className="project-number">PROJECT 01</span>
            <h3>Portfolio Website</h3>
            <p>
              My personal portfolio website built using React and CSS.
            </p>
            <div className="project-tags">
              <span>React</span>
              <span>CSS</span>
            </div>
          </div>
        </div>

        <div className="project-card">
          <div className="project-preview theme-preview">
            <span className="preview-label">THEME SWITCHER</span>
            <div className="theme-box">
              <span>☀</span>
              <span>Light Mode</span>
            </div>
            <div className="theme-box dark-box">
              <span>☾</span>
              <span>Dark Mode</span>
            </div>
          </div>

          <div className="project-info">
            <span className="project-number">PROJECT 02</span>
            <h3>Theme Switcher</h3>
            <p>
              A React application with Light Mode and Dark Mode.
            </p>
            <div className="project-tags">
              <span>React</span>
              <span>Context API</span>
            </div>
          </div>
        </div>

        <div className="project-card">
          <div className="project-preview filter-preview">
            <span className="preview-label">PRODUCT FILTER</span>
            <div className="filter-search">Search products...</div>
            <div className="filter-items">
              <span>Product 01</span>
              <span>Product 02</span>
              <span>Product 03</span>
            </div>
          </div>

          <div className="project-info">
            <span className="project-number">PROJECT 03</span>
            <h3>Product Filter</h3>
            <p>
              A product listing application with search and filter features.
            </p>
            <div className="project-tags">
              <span>React</span>
              <span>JavaScript</span>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Projects;
