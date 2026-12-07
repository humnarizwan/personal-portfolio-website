
import './Skills.css';

function Skills() {
  return (
    <section id="skills" className="skills">

      <div className="skills-heading">
        <span>WHAT I KNOW</span>
        <h2>My <span>Skills</span></h2>
        <p>Technologies I use to create modern websites.</p>
      </div>

      <div className="skills-container">

        <div className="skill-card">
          <span>01</span>
          <h3>HTML</h3>
        </div>

        <div className="skill-card">
          <span>02</span>
          <h3>CSS</h3>
        </div>

        <div className="skill-card">
          <span>03</span>
          <h3>JavaScript</h3>
        </div>

        <div className="skill-card">
          <span>04</span>
          <h3>React</h3>
        </div>

      </div>

    </section>
  );
}

export default Skills;
