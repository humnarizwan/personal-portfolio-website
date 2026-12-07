
import './Home.css';
import myPhoto from '../assets/myphoto.jpeg';

function Home() {
  return (
    <section id="home" className="home">

      <div className="home-content">
        <span className="home-tag">
          WELCOME TO MY PORTFOLIO
        </span>

        <h3>Hi, I'm</h3>

        <h1>
          Humna <span>Rizwan</span>
        </h1>

        <h2>Frontend Developer</h2>

        <p>
          I create beautiful, responsive and user-friendly
          websites using modern web technologies.
        </p>

        <div className="home-buttons">
          <a href="#contact" className="primary-btn">
            Contact Me
          </a>

          <a href="#projects" className="secondary-btn">
            View My Work
          </a>
        </div>
      </div>

      <div className="home-visual">
        <div className="profile-circle">
          <img src={myPhoto} alt="Humna Rizwan" />
        </div>

        <div className="pink-circle"></div>

        <div className="profile-label">
          <span>✦</span> Creative Developer
        </div>
      </div>

    </section>
  );
}

export default Home;
