
import './About.css';

function About() {
  return (
    <section id="about" className="about">

      <div className="about-container">

        <div className="about-content">
          <span className="about-tag">GET TO KNOW ME</span>

          <h2>About <span>Me</span></h2>

          <p>
            My name is Humna. I am a passionate Frontend Developer
            who enjoys creating beautiful, modern and responsive
            websites.
          </p>

          <p>
              I focus on developing modern and responsive web applications
  that deliver smooth, engaging and user-friendly experiences.
          </p>

          <a href="#contact" className="about-btn">
            Let's Connect
          </a>
        </div>

        <div className="about-details">

          <div className="about-card">
            <span className="about-icon">✦</span>
            <h3>Creative Design</h3>
            <p>Creating clean and attractive website designs.</p>
          </div>

          <div className="about-card">
            <span className="about-icon">⌘</span>
            <h3>Frontend Development</h3>
            <p>Building responsive websites using React and CSS.</p>
          </div>

          <div className="about-card">
            <span className="about-icon">♡</span>
            <h3>Continuous Learning</h3>
            <p>Always learning new technologies and improving my skills.</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
